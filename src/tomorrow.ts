import type { GameState, PageDefinition } from "./types";
import { remember } from "./journal.ts";
import { deliveryIsAvailable, scheduleReplyAt } from "./reply-scheduling.ts";

const atlas = new URL("../assets/images/returns/northbridge.png", import.meta.url).href;
const base = "web://junior.freeport.net/~directory/";
export const clipping = base + "night.htm";
const atrium = base + "walk.htm",
  court = base + "court.htm",
  stairs = base + "down.htm",
  shop = base + "b1.htm";
const trace = base + "tester.htm",
  results = base + "carbon.htm",
  answer = base + "postscript.htm";
const go = (url: string, label: string) => `<button data-nav="${url}">${label}</button>`;
const items = [
  {
    name: "Blue bowl",
    id: "bowl",
    notes: [392, 784, 784],
    sound: "low, high, high",
  },
  {
    name: "Yellow umbrella",
    id: "rain",
    notes: [784, 392, 784],
    sound: "high, low, high",
  },
  {
    name: "Red shoe",
    id: "shoe",
    notes: [784, 784, 392],
    sound: "high, high, low",
  },
];
type Item = (typeof items)[number];
const chosen = (s: GameState) => items.find((x) => s.flags["returns_" + x.id]);
const receipt = (s: GameState) => s.directMessages?.find((m) => m.id === "returns-slip");
const arrived = (s: GameState, id: string) => {
  const msg = s.directMessages?.find((m) => m.id === id);
  return !!msg && deliveryIsAvailable(msg.availableAt, s.gameTime);
};
export function returnsDue(s: GameState, until: string) {
  const slip = receipt(s);
  return (
    !!slip && !deliveryIsAvailable(slip.availableAt, s.gameTime) && deliveryIsAvailable(slip.availableAt, until)
  );
}
function start(s: GameState) {
  return `<main class="tm tm-zine">
 <header><small>THE AFTER HOURS SHOPPER • CACHE RESCUE #12</small><h1>There’s a mall behind the mall.</h1></header>
 <div class="tm-cover" style="background-image:url('${atlas}')" role="img" aria-label="Empty Northbridge fountain court"></div>
 <p>My dad ran the key kiosk at Northbridge. He knows every door in the place. He says there’s six feet of dirt between the food court and the water main.</p>
 <p>Then where did we go to return things? Three kids in my class remember going downstairs. One of them drew me a map. — Kit</p>
 <article><b>From the letters page, Bellwater High / May 1997</b>
 <p>“look for the clock in the gold wall. the one in the pizza place is the wrong way round. the sign downstairs says TOMORROW’S RETURNS. you give them something and that night they put it in your dream.</p>
 <p>“check at <b>2:10 in the morning</b>. three notes come out of the modem. i took the speakers off the computer and put them in the garage. i could still hear it.”</p>
 <b>— Darren R., grade 10</b></article>
 <p>Our editor printed that under FICTION. Darren sent back a copy with the heading cut out.</p>
 <p><b>October ’99.</b> Marla found the old Home Planet sales disc. The pictures are on here and the sound files still work. Try the two passages beside the fountain. Click the pictures or use the buttons underneath.</p>
 ${go(atrium, "▶ Walk Northbridge • CD edition 1995")} ${receipt(s) ? go(shop, "My claim check") : ""} ${s.flags.returns_proof ? go(results, "Read the pilot returns") : ""} ${arrived(s, "returns-in") ? go(answer, "Darren’s correction") : ""}
 <footer>${go("web://raven.web/files", "Raven’s file list")} ${go("web://junior.freeport.net/~kit/links.old", "Kit’s hot list")}</footer></main>`;
}
const descriptions = [
  "A fountain under a dark glass roof. Corridors lead left and right.",
  "The pizza counter is closed. A big wall clock reads ten past ten.",
  "Escalators go down beside a gold mirror wall.",
  "An empty counter marked Tomorrow’s Returns. A brass bell beside a closed door.",
];
function scene(i: number, hot: string, below: string) {
  return `<main class="tm tm-tour"><header>HOME PLANET <span>•</span> NORTHBRIDGE &nbsp; / &nbsp; ${["CENTRE COURT", "FOOD COURT", "WEST LIFTS", "B1"][i]}</header>
 <div class="tm-scene tm-frame-${i}" style="background-image:url('${atlas}')"><span class="tm-alt">${descriptions[i]}</span>${hot}</div>
 <section>${below}</section><footer>${go(clipping, "Return to the letters page")}</footer></main>`;
}
const spot = (x: number, y: number, url: string, label: string) =>
  `<button style="left:${x}%;top:${y}%" aria-label="${label}" title="${label}" data-nav="${url}">${x < 50 ? "◀" : x === 50 ? "▼" : "▶"}</button>`;
function foyer(s: GameState) {
  return scene(
    0,
    spot(17, 56, stairs, "West lifts") + spot(81, 56, court, "Food court"),
    `${go(stairs, "◀ West lifts")} ${go(court, "Food court ▶")} ${s.flags.returns_open ? go(shop, "B1 • Returns") : ""}
 <p>“Please take a moment to find your reflection in the water. This will be your starting position.”</p>
 <small>Kit: Dad’s kiosk should be right here. The disc maker took it out so you could see the fountain.</small>`,
  );
}
function food() {
  return scene(
    1,
    `<button style="left:63%;top:27%" data-clockface title="Inspect the clock" aria-label="Inspect the clock">+</button>`,
    `<button data-clockface>Look at the clock</button> ${go(atrium, "Fountain")} ${go(stairs, "West lifts ›")}
 <p data-clock-note>All concessions closed. The clock hasn’t moved since the disc went to press.</p>
 <details><summary>Read the note under the pizza tray</summary>“To the artist. Please remove the clock from the west wall. You painted it as seen from the tables. From the escalator you’d only see it in the mirror.”</details>`,
  );
}
function lifts(s: GameState) {
  const open = s.flags.returns_open;
  return scene(
    2,
    `<button style="left:80%;top:34%" data-mirror aria-label="Look in the gold wall" title="Look in the gold wall">+</button>` +
      (open ? spot(50, 74, shop, "Down to B1") : ""),
    `${go(atrium, "Fountain")} ${go(court, "Food court")} <button data-mirror>Inspect gold wall</button>
 <p data-mirror-note>${open ? "Service floor restored." : "B1 is missing from the menu. There’s a clock-shaped hole in the gold wall."}</p>
 ${
   open
     ? go(shop, "Ride down to B1 ›")
     : `<form data-set-clock><b>Restore the reflection</b>
 <label>Hour <select name="hour">${Array.from({ length: 12 }, (_, i) => `<option>${i || 12}</option>`).join("")}</select></label>
 <label>Minutes <select name="minute">${Array.from({ length: 12 }, (_, i) => `<option>${String(i * 5).padStart(2, "0")}</option>`).join("")}</select></label>
 <button>Set hands</button><output role="status"></output></form>
 <details><summary>Kit’s sketch</summary>Copy the clock from the food court as it would look in a mirror. Left and right trade places. The long hand moves from the 2 to the 10. The short hand should be just shy of the 2.</details>`
 }
 `,
  );
}
const itemArt = [
  '<path fill="#549edd" d="M2 9h28Q28 24 19 24v2h-6v-2Q5 24 2 9"/><ellipse cx="16" cy="9" rx="14" ry="3" fill="#a0ecff"/>',
  '<path fill="none" stroke="white" stroke-width="2" d="M16 3v22q0 7-5 2"/><path d="M1 16q15-27 30 0l-8-2-7 2-7-2z" fill="#ffdb41"/>',
  '<path fill="#e66062" d="M3 10h8l6 7 11 1 2 6H3z"/><path stroke="white" stroke-width="2" d="M3 24h27M11 14l5-3M14 17l5-3"/>',
];
function counter(s: GameState) {
  if (!s.flags.returns_open) return start(s);
  const item = chosen(s);
  const due = arrived(s, "returns-slip");
  return scene(
    3,
    `<button data-chime style="left:68%;top:56%" aria-label="Ring counter bell" title="Ring counter bell">♪</button>`,
    `<button data-chime>Ring for service</button> ${go(atrium, "Back upstairs")}
 <p data-bell-note role="status">${item ? "Claim check issued. Keep the little tune." : "Returns accepted until yesterday. Ring for service."}</p>
 ${
   item
     ? `<article class="tm-ticket"><b>01 • ${item.name} / ${item.sound}</b><br>
 ${
   due
     ? go(trace, "Morning slip ready • check the overnight log ›")
     : `Pickup at 2:10 AM. Orbit Mail will hold your copy.
 <button data-session="sleep">☾ Choose how long to sleep</button>`
 }</article>`
     : `<div data-goods hidden><p>Select one sample to send back. We’ll keep its sound on file for the night service. One trial per household.</p>
 <div class="tm-goods">${items.map((x, i) => `<button data-return="${x.id}"><svg viewBox="0 0 32 32" aria-hidden="true">${itemArt[i]}</svg>${x.name}</button>`).join("")}</div></div>`
 }`,
  );
}
function log(s: GameState) {
  const item = chosen(s);
  if (!item || !arrived(s, "returns-slip"))
    return `<main class="tm tm-meter"><header>HOME PLANET • OVERNIGHT SERVICE</header><p>${item ? "Check Orbit Mail after the 2:10 AM exchange." : "No claim check on file."}</p>${go(shop, "Visit Tomorrow’s Returns")} ${go(clipping, "Back to Kit’s page")}</main>`;
  return `<main class="tm tm-meter"><header>HOME PLANET • OVERNIGHT SERVICE<br><small>Line monitor / cached events / local time</small></header>
 <p>Kit: The little meter on the disc records each sound the machine makes. The store tune sometimes comes back in the middle of the night. Darren said it would come from the modem. Let’s find out.</p>
 <article><b>Claim check / ${item.name}</b> <button data-tone="${item.id}">▶ ${item.sound}</button></article>
 <p>The night service mutes the PC speakers while it updates prices. Click any event to hear the tones and see which part played them. Find the second performance of your tune. Marla sent me a carbon copy from the trial. Mark the matching block to compare it with her notes.</p>
 <div class="tm-events">${events(item)
   .map(
     ([time], i) =>
       `${i === 1 ? "<small>☾ NIGHT SERVICE • PC SPEAKERS OFF</small>" : ""}<button data-event="${i}">${time} &nbsp; ▶ &nbsp; READ BLOCK ${i + 1}</button>`,
   )
   .join("")}</div>
 <div data-block role="status">No block selected.</div>
 <output role="status"></output>
 ${s.flags.returns_proof ? go(results, "View the pilot returns ›") : ""}
 <footer>${go(shop, "Downstairs counter")} ${go(clipping, "Check Darren’s letter")}</footer></main>`;
}
// Independent of the resident's choice, one control tone and one later PC echo.
function events(item: Item): [string, string, Item][] {
  const other = items[(items.indexOf(item) + 1) % items.length];
  const pair: [string, string, Item][] = [
    ["02:10:00", "Modem • local monitor", item.id === "rain" ? other : item],
    ["02:10:02", "Modem • local monitor", item.id === "rain" ? item : other],
  ];
  return [["At counter", "Computer speakers", item], ...pair, ["Readback", "Computer speakers", item]];
}
function report(s: GameState) {
  if (!s.flags.returns_proof) return start(s);
  return `<main class="tm tm-paper"><header>HOME PLANET / NORTHBRIDGE • FIELD TRIAL 95-03</header>
 <h2>Will you remember us tomorrow?</h2>
 <p><i>Kit: I asked Marla what the little tune was for. She faxed me this from the dry cleaner’s. I’ve typed it out below. The fold went right through the names.</i></p>
 <p>We gave each floor sample a three-note price tag. The customer handled the sample on screen and heard the tag. During the automatic rate update at 02:10 the exchange played the same tag back down the line.</p>
 <p>For kiosk orders, route the tag to the family’s Orbit number from the delivery card. Home users go straight on the night list.</p><p>The voice modem’s little dial speaker stays powered while the host sleeps. Leave it open for four seconds after pickup. Pair each tag with a second sample the customer skipped. Alternate the order. Do not tell the household which item will be repeated.</p>
 <p><b>Morning interview.</b> Before displaying the catalogue, ask what the customer remembers dreaming about. Record the first object mentioned. Then offer free delivery.</p>
 <h3>Selected returns • interviewer’s carbon</h3>
 <dl><dt>04 / blue bowl</dt><dd>“I was carrying soup up the escalator. Every time I got to the top the bowl was empty.”</dd>
 <dt>11 / red shoe</dt><dd>“I was awake. It woke the dog. I want the number of the man who thought of it.”</dd>
 <dt>18 / yellow umbrella</dt><dd>“My husband bought the umbrella. I’ve never been to Northbridge. Is that the one with the clock?”</dd></dl>
 <p>Margin note • All three households saw the goods before bed. We didn’t run a silent group. Please take “insertion” off the chart before the director gets here.</p>
 <p><b>Service note, 1999.</b> The discounts ended in March ’95. A test return still puts the night call through. It’s on the same automatic line as the price list.</p>
 <p><b>Marla K.</b> That returns desk only existed on the disc. We had to put the interview somewhere, so the artist drew another floor. He sent me a bill for the escalators.</p>
 ${s.flags.radio_correction ? `<p><b>Kit’s update after Mira’s correction.</b> Same question again. How many people did they ask? Three interesting answers fit on the page. Where’s the rest of the stack?</p>` : ""}
 ${s.flags.returns_sent ? (arrived(s, "returns-in") ? go(answer, "Read Raven’s answer") : "Sent privately. Check Orbit Mail later.") : "<button data-tell-raven>Send Raven the line log and the carbon privately</button>"}
 <footer>${go(trace, "Read the monitor")} ${go(clipping, "Letters page")}</footer></main>`;
}
function raven(s: GameState) {
  if (!arrived(s, "returns-in")) return start(s);
  return `<main class="tm tm-void"><header>THE VOID &nbsp; / &nbsp; CORRECTIONS TO THE LETTERS PAGE</header>
 <h2>i’d like my heading back.</h2>
 <p>i told them there was another floor. i told them the little speaker went on when everybody was asleep. i even got the minute right.</p>
 <p>juniper came over with a screwdriver. there IS a speaker. you can see it through the holes. i spent two years drawing a second secret one right next to it.</p>
 <p>we called the paper. they offered to print “a local student.” i made them put my name.</p>
 <blockquote>BELLWATER HIGH / CORRECTION<br>Darren Ravenwood correctly described the night service in the Home Planet trial. His letter should have appeared under Local News.</blockquote>
 <p>i cut that part out for my dad. he’s going to take it to work in his lunch.</p>
 <details><summary>one thing i left out of the correction</summary>
 <p>i was number 04. dad found the order card. we tried the bowl at the kiosk while mom got her keys cut. dad wrote our Orbit number down for the free delivery.</p>
 <p>i remember the soup dream. i remember the lady calling at breakfast. i don’t remember telling her the bowl was empty.</p><p>what i remember is that somebody at the top took it out of my hands. i could feel the weight go.</p>
 <p>the carbon’s in her handwriting. maybe she tidied it up. maybe i’ve been telling it wrong.</p></details>
 <footer>${go(results, "The carbon")} ${go("web://raven.web/home", "Back to the Void")}</footer></main>`;
}
function page(url: string, title: string, render: PageDefinition["render"], listed = false): PageDefinition {
  return {
    url,
    title,
    render,
    site: "directory",
    ownerId: "orbit_guide",
    listed,
    searchable: listed,
    summary: listed
      ? "Kit’s collection of Northbridge Mall rumours and a lost electronic shopping tour."
      : "Home Planet • CD-ROM supplement",
    searchTerms: listed
      ? ["Tomorrow’s Returns", "tomorrow's returns", "northbridge", "mall basement", "mall dreams", "home planet"]
      : [],
  };
}
export const tomorrowPages: Record<string, PageDefinition> = {
  [clipping]: page(clipping, "Tomorrow’s Returns • After Hours Shopper", start, true),
  [atrium]: page(atrium, "Northbridge • Fountain", foyer),
  [court]: page(court, "Northbridge • Concessions", food),
  [stairs]: page(stairs, "Northbridge • West lifts", lifts),
  [shop]: page(shop, "Home Planet • B1", counter),
  [trace]: page(trace, "Home Planet • Night service", log),
  [results]: page(results, "Home Planet • Interview returns", report),
  [answer]: page(answer, "Darren’s correction", raven),
};

export function checkHands(hour: string, minute: string) {
  if (hour === "1" && minute === "50") return "";
  if (hour === "10" && minute === "10")
    return "That’s the clock above the tables. In the mirror, the long hand points left.";
  if (minute === "50")
    return "The minute hand is right. The little hand is just before two, so which hour is still running?";
  return "The long hand in the food court points to the 2. Where does it point in the gold wall?";
}
export function issueSlip(s: GameState, id: string) {
  const item = items.find((x) => x.id === id);
  if (!item || receipt(s) || s.currentUrl !== shop || !s.flags.returns_open) return;
  const time = new Date(s.gameTime);
  time.setHours(2, 10, 0, 0);
  if (time.getTime() <= new Date(s.gameTime).getTime()) time.setDate(time.getDate() + 1);
  time.setMinutes(11);
  const availableAt = time.toISOString();
  s.flags["returns_" + id] = true;
  s.directMessages.push({
    id: "returns-slip",
    role: "owner",
    ownerId: "orbit_guide",
    author: "Home Planet • Automatic Receipt",
    channel: "email",
    createdAt: availableAt,
    availableAt,
    subject: "A return was made in your name",
    text:
      "Customer copy • " +
      item.name +
      "\n\nYour scheduled exchange ran at 2:10 AM. The PC speakers were off. The service log contains four sound events. Keep this copy if you wish to dispute the return.",
    linkUrl: trace,
    linkLabel: "Listen to the event log",
  });
  remember(
    s,
    "returns-item",
    "Left the " +
      item.name.toLowerCase() +
      " at Tomorrow’s Returns. Its tune goes " +
      item.sound +
      ". Darren predicted the modem would play it at 2:10 AM. Check my mail after that.",
  );
}
function sendProof(s: GameState) {
  if (!s.flags.returns_proof || s.currentUrl !== results || s.flags.returns_sent) return;
  s.flags.returns_sent = true;
  const createdAt = s.gameTime;
  const common = { channel: "email" as const, ownerId: "darkraven_xx", createdAt };
  const trust =
    s.storyPhase === 1
      ? "you sent this to me first. thanks."
      : s.flags.raven_notes_only
        ? "you kept my name off the other file. i’d like it on this one."
        : "i still wish you hadn’t sent the whole file. but when i said tell me if you find anything interesting, this is EXACTLY what i meant.";
  s.directMessages.push(
    {
      ...common,
      id: "returns-out",
      role: "player",
      author: s.playerName || "Player",
      subject: "You got the minute right",
      text: "I found the basement on a Home Planet sales disc. I saved the night monitor and the 1995 customer interviews. You were right about the modem.",
    },
    {
      ...common,
      id: "returns-in",
      role: "owner",
      author: "xX_DarkRaven_Xx",
      availableAt: scheduleReplyAt("darkraven_xx", "email", createdAt),
      subject: "re: you got the minute right",
      linkUrl: answer,
      linkLabel: "Read Darren’s correction",
      text:
        trust +
        "\n\ni took the printout to the school paper. first time anybody’s asked me to check the spelling of my name.\n\nplease don’t post the interview numbers. there’s a reason. open the bit at the bottom.",
    },
  );
  remember(
    s,
    "returns-sent",
    "Sent Raven his proof privately. The trial tried to put a product into people’s dreams. Three interviews can’t tell us whether it worked.",
  );
}
export function mallReply(s: GameState, who: string, question: string) {
  if (
    who !== "darkraven_xx" ||
    !arrived(s, "returns-in") ||
    !/\b(northbridge|home planet|tomorrow['’]?s returns|mall|blue bowl|soup dream)\b/i.test(question)
  )
    return;
  if (/alien|somnari|proof|prove/i.test(question))
    return "the basement is on the disc. the sound is on the wire. i can prove those two. i crossed out the 100% part on my copy.";
  if (/bowl|soup|04|dream/i.test(question))
    return "i was four. i mean number 04. i was fourteen. sorry. i still get this feeling in my hands like i’m trying to keep the soup level.";
  return "the paper printed my correction. dad took it to work. i thought he was embarrassed about the whole mall thing. turns out he’d been telling people about it for years.";
}
let audio: AudioContext | undefined;
export function stopMall() {
  const old = audio;
  audio = undefined;
  if (old && old.state !== "closed") void old.close();
}
function play(notes: number[], volume: number) {
  stopMall();
  if (!volume || !window.AudioContext) return;
  const ctx = (audio = new AudioContext());
  void ctx.resume();
  notes.forEach((hz, i) => {
    const wave = ctx.createOscillator(),
      amp = ctx.createGain(),
      start = ctx.currentTime + 0.02 + i * 0.27;
    wave.frequency.value = hz;
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(0.0012 * volume, start + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);
    wave.connect(amp).connect(ctx.destination);
    wave.start(start);
    wave.stop(start + 0.5);
  });
  window.setTimeout(() => {
    if (audio === ctx) stopMall();
  }, 1200);
}
export function bindMall(
  s: GameState,
  save: () => Promise<unknown>,
  render: () => void,
  navigate: (url: string) => void,
) {
  const root = document.querySelector<HTMLElement>(".browser-viewport .tm");
  if (!root) {
    stopMall();
    return;
  }
  const volume = s.settings.musicVolume;
  root.querySelectorAll("[data-clockface]").forEach((el) =>
    el.addEventListener("click", () => {
      root.querySelector("[data-clock-note]")!.textContent =
        "Ten past ten. Long hand on the 2, little hand just past 10. Somebody’s scratched WEST WALL into the rim.";
      root.querySelector("[data-clock-note]")!.scrollIntoView({ block: "nearest" });
      remember(
        s,
        "returns-clock",
        "The food court clock stopped at 10:10. The escalators faced a wall of gold mirrors.",
      );
      void save();
    }),
  );
  root.querySelectorAll("[data-mirror]").forEach((el) =>
    el.addEventListener("click", () => {
      root.querySelector("[data-mirror-note]")!.textContent =
        "The pizza sign reads backwards. Set the hands as they would appear in that reflection.";
      root.querySelector("[data-mirror-note]")!.scrollIntoView({ block: "nearest" });
    }),
  );
  root.querySelector<HTMLFormElement>("[data-set-clock]")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget as HTMLFormElement,
      data = new FormData(form);
    const error = checkHands(String(data.get("hour")), String(data.get("minute")));
    if (error) {
      form.querySelector("output")!.textContent = error;
      return;
    }
    s.flags.returns_open = true;
    remember(
      s,
      "returns-basement",
      "Set the clock to 1:50 in the mirror. The old disc has a whole floor under Northbridge Mall.",
    );
    navigate(shop);
  });
  root.querySelector("[data-chime]")?.addEventListener("click", () => {
    const item = chosen(s);
    play(item?.notes ?? [1150], volume);
    root.querySelector("[data-bell-note]")!.textContent = item
      ? item.sound
      : "Ding. • What would you like to return?";
    const goods = root.querySelector<HTMLElement>("[data-goods]");
    if (goods) {
      goods.hidden = false;
      goods.scrollIntoView({ block: "nearest" });
    }
  });
  root.querySelectorAll<HTMLElement>("[data-return]").forEach((el) =>
    el.addEventListener("click", () => {
      issueSlip(s, el.dataset.return!);
      const item = chosen(s);
      if (!item) return;
      play(item.notes, volume);
      void save();
      render();
      document.querySelector(".tm-ticket")?.scrollIntoView({ block: "nearest" });
    }),
  );
  const item = chosen(s);
  if (!item) return;
  root.querySelector("[data-tone]")?.addEventListener("click", () => play(item.notes, volume));
  root.querySelectorAll<HTMLElement>("[data-event]").forEach((el) =>
    el.addEventListener("click", () => {
      const i = Number(el.dataset.event);
      const [time, path, cue] = events(item)[i];
      play(cue.notes, volume);
      const block = root.querySelector<HTMLElement>("[data-block]")!;
      block.innerHTML = `<b>${time} / ${path}</b> • ${cue.sound} <button>Mark as the overnight return</button>`;
      const out = root.querySelector("output")!;
      out.textContent = "";
      block.scrollIntoView({ block: "nearest" });
      block.querySelector("button")!.addEventListener("click", () => {
        if (cue !== item || path === "Computer speakers") {
          out.textContent =
            cue !== item
              ? "Right speaker, different tune. Check the high and low notes on your slip."
              : "Same tune, but the computer speakers are awake here. Find it while they’re off.";
          out.scrollIntoView({ block: "nearest" });
          return;
        }
        if (!arrived(s, "returns-slip")) return;
        s.flags.returns_proof = true;
        remember(
          s,
          "returns-monitor",
          "02:10. The modem’s own speaker played the exact three notes with the computer speakers off. Just like Darren said in 1997.",
        );
        navigate(results);
      });
    }),
  );
  root.querySelector("[data-tell-raven]")?.addEventListener("click", () => {
    sendProof(s);
    void save();
    render();
  });
}
