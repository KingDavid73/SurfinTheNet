import type { GameState, PageDefinition } from "./types";
import { remember } from "./journal.ts";
import { scheduleReplyAt, deliveryIsAvailable } from "./reply-scheduling.ts";

const front = new URL("../assets/images/evening-street/front.png", import.meta.url).href;
const back = new URL("../assets/images/evening-street/back.png", import.meta.url).href;
const base = "web://junior.freeport.net/~lois/";
export const catalogue = base + "sale.htm";
const lesson = base + "street.htm";
const repair = base + "service.htm";
export const booklet = base + "teachers.htm";
const drawing = base + "foldout.htm";
const go = (url: string, label: string) => `<button data-nav="${url}">${label}</button>`;
const late = (s: GameState) => s.storyPhase === 7 && s.flags.shift_closed;
// The same sheet can be visited months before Lois adds the order clipping.
// It counts as read only after this version has been turned over.
export function schoolNotice(s: GameState) {
  if (!late(s)) return "";
  const reply = s.directMessages?.find(m => m.id === "es-raven-in");
  if (reply) return deliveryIsAvailable(reply.availableAt, s.gameTime)
    ? "Lois’s packet • Raven replied by mail"
    : "Lois’s packet • number sent, waiting for mail";
  if (s.flags.es_order_seen) return "Lois’s packet • Room 31 order";
  return s.flags.es_solved ? "NEW • Order slip in Lois’s packet" : "NEW • Lois found school records for Lot 46";
}
const order = [3, 1, 5, 2, 4];
const spots = [21.3, 32.5, 43.7, 54.8, 65.9, 76.8];
function street() {
  return `<div class="es-box"><img src="${front}" alt="Evening Street. Six little houses above one ivory button.">${spots.map((x, i) => `<i data-bulb="${i + 1}" style="left:${x}%"></i>`).join("")}
 <button data-key aria-label="Light my window, number six" title="Light my window" disabled></button></div>`;
}
function index(s: GameState) {
  return `<main class="es es-sale"><header><small>LOIS’S SCHOOL SURPLUS • SALES LIST 9 • SPRING 1998</small><h1>The Lending Cupboard</h1><em>Retired equipment for home and Sunday school use</em></header>
 <section><img src="${front}" alt="Six little houses on a wooden classroom set"><b>LOT 46 &nbsp; • &nbsp; EVENING STREET</b><h2>Can you hear your house?</h2>
 Bellwater Schools. Model E-6. One key, one cord. Bulbs good. <s>$4.00</s> <strong>WITHDRAWN</strong>
 <p>The lady who bought this brought it back on the bus. She said it had learned her boy’s name. I gave her the four dollars and the fare.</p>
 ${late(s) && !s.flags.es_solved ? "<p><b>Just found in the stockroom</b> • The order book for the year they tried this at Bellwater. Try the lesson and check my repair diary. I put the slip with the teacher’s packet.</p>" : ""}
 ${go(lesson, "Try the lesson in your browser »")} ${s.flags.es_tried ? go(repair, "My repair diary") : ""} ${s.flags.es_solved ? go(booklet, schoolNotice(s) || "Teacher’s packet") : ""}</section>
 <details><summary>Lot 47 • painted wooden fruit, 19 pieces</summary>Two pears, sixteen apples and one that’s either an onion or a badly chipped peach. I’m asking a quarter. Pam wants the crate.</details>
 <details><summary>Lot 48 • overhead projector cart</summary>On loan to the bowling alley until they get the ladies’ scores straightened out. Please quit calling about it.</details>
 <p>My nephew transferred the lesson from the brown record and made a working picture of the box. He wanted to put little people in the windows. I made him take them out.</p>
 <footer>${go("web://paperbird.home/crafts", "Pam’s craft table")} ${go("web://junior.freeport.net/~kit/links.old", "More night people")}</footer></main>`;
}
function firstReport(s: GameState) {
  if (!s.flags.es_tried) return "";
  return `<article class="es-slip"><b>FIRST TRIAL • WINDOW 6</b><p>${s.flags.es_answered ? "You lit your window. The whole street answered." : "You left yours dark. You were the only one."}</p>
 <p>My nephew wrote down the order the other children came in. Third house, first, fifth, second, fourth. I asked him to run it again with the school cord out.</p>
 ${go(repair, "See what he found behind the houses ›")}</article>`;
}
function player(s: GameState) {
  return `<main class="es es-play"><header>EVENING STREET &nbsp; ✦ &nbsp; LISTENING LESSON 4</header>
 <p>You are in the <b>last house on the right</b>. The other five children have their own keys. If you hear your name, press the round ivory button. Otherwise wait for the bell.</p>
 <div class="es-console">${street()}<aside><button data-begin>${s.flags.es_tried ? "Play again" : "Begin lesson"}</button>
 <button data-press disabled>Light mine</button>
 <output aria-live="polite">Ready • 8 seconds</output>
 ${s.flags.es_tried ? go(repair, "Next • Repair diary ›") : ""}
 <small>All sounds are captioned. You may play with the volume off.</small></aside></div>
 <div data-es-result>${firstReport(s)}</div>
 <footer>${go(catalogue, "Back to Lois’s sale list")}</footer></main>`;
}
const tests = [
  ["es_alone", "Get the five replies with the school line unplugged. Leave your own button alone."],
  ["es_single", "Now stop the drum. Can you get just your own window without the school line?"],
] as const;
function bench(s: GameState) {
  if (!s.flags.es_tried) return locked();
  return `<main class="es es-repair"><header>LOIS / SATURDAY REPAIRS &nbsp; • &nbsp; No. 46</header>
 <h2>Six bulbs. Five little brass fingers.</h2>
 <p>I printed the back photo in reverse so the bulbs line up with the front. The little fingers ride over bumps on a clockwork drum. The cord from the school goes straight to that little speaker. I can’t find a place for another child to plug in.</p>
 <div class="es-console"><div class="es-parts"><img src="${back}" alt="Open back. Five brass contacts on a pinned drum, six bulbs and a separate speaker.">
 <div class="es-testrow">${spots.map((_, i) => `<i data-bulb="${i + 1}">${i + 1}</i>`).join("")}</div></div>
 <aside><b>BENCH COPY</b>
 <label><input type="checkbox" data-line checked> School line</label>
 <label><input type="checkbox" data-drum checked> Drum engaged</label>
 <label><input type="checkbox" data-push> Press ivory key</label>
 <button data-wind>Wind once</button></aside></div>
 <output aria-live="polite">Change the switches, then wind the motor.</output>
 <ol>${tests.map(([flag, hint]) => `<li data-test-note="${flag}" class="${s.flags[flag] ? "checked" : ""}">${hint}</li>`).join("")}</ol>
 <section data-es-end ${s.flags.es_solved ? "" : "hidden"}><b>There was only one child.</b> <p>Lois again. The five lamps come on in the same order every time. That brass drum was sitting in for the rest of the class. So what was on the record?</p>${go(booklet, "Read the sheet from the record sleeve ›")}</section>
 <footer>${go(lesson, "Run the original lesson")} ${go(catalogue, "Sale list")}</footer></main>`;
}
function locked() {
  return `<main class="es es-sale"><p>This sheet goes with Lot 46. Try the little box first.</p>${go(catalogue, "Open the sale list")}</main>`;
}
function instructions(s: GameState) {
  if (!s.flags.es_solved) return locked();
  return `<main class="es es-leaf"><header>COMMON ROOM SCHOOL SUPPLY &nbsp; • &nbsp; BELLWATER<br>CATALOGUE 1963–64 &nbsp; / &nbsp; E-6 &nbsp; / &nbsp; STAFF COPY</header>
 <h1>How many heard?</h1>
 ${late(s) ? `<article><b>${schoolNotice(s)}</b><p>Look on the back of the pupil’s sheet. I clipped the school’s order right below the printer’s proof. — Lois</p>${go(drawing, "Check the pupil’s copy ›")}</article>` : ""}
 <p><b>4a.</b> Seat one pupil at the orange house. Explain that five classmates in the adjoining room will be listening to the same transmission.</p>
 <p><b>4b.</b> Play the band marked ROOM ONLY. There is a short length of sound recorded in the empty room and a bell. <u>No names are spoken on this band.</u></p>
 <p><b>4c.</b> Ask which child heard first. If the pupil objects that there were no other children, ask instead how many there should have been.</p>
 <p class="es-pencil">${s.flags.es_answered ? "You pressed it. So did I. I remember thinking if I was last again they wouldn’t let me carry the flag." : "You waited. I pressed it. I remember thinking if I was last again they wouldn’t let me carry the flag."} — Lois</p>
 <p><b>4d.</b> Give out the folded sheet. Keep the small end toward the pupil. Do not supply a word for the person at the other end.</p>
 ${go(drawing, "Open the folded sheet ›")}
 ${
   s.flags.radio_correction
     ? `<article><b>From Lee’s archive • attached to a request for prices, 4 November 1994</b>
 <p>FROM: River Road field office &nbsp; / &nbsp; TO: Demonstration Sales<br>Yesterday’s count stands. Please quote for an E-6 wired to show five houses staying dark. We wish the listener to believe the other households have elected to stay in.</p>
 <p>In pencil: “A bulb that never lights looks broken. Let them see it work first.”</p>
 <p class="es-pencil">The day after the Morrow drill. They’d already counted real porch lights. Now they wanted to make up the neighbors’ answers. I have the price request. I haven’t found a delivery slip. — Lee</p>
 ${go("web://nightsignal.net/home", "Mira’s correction")}</article>`
     : ""
 }
 <footer>${go(repair, "Back to the bench")}</footer></main>`;
}
function fold(s: GameState) {
  if (!s.flags.es_solved) return locked();
  const reply = s.directMessages?.find((m) => m.id === "es-raven-in");
  return `<main class="es es-leaf"><header>COMMON ROOM &nbsp; • &nbsp; PUPIL’S COPY &nbsp; / &nbsp; 4d</header>
 <h2>Draw the person who was listening.</h2>
 ${late(s) ? `<p class="es-pencil">${schoolNotice(s)} • Turn the sheet over to read the clipping.</p>` : ""}
 <p>Put the feet on the short line. Put the top of the head on the long line. Fill the space between the two folds.</p>
 <figure class="es-paper"><svg viewBox="0 0 320 174" role="img" aria-label="A tall narrow drawing space between two creases. Turn it over to see the sample.">
 <path d="M138 0v174M182 0v174" stroke="#927d56" stroke-dasharray="3 2" fill="none"/>
 <path d="M122 16h76M147 158h26" stroke="#352d22"/>
 <g class="es-person" fill="none" stroke="#393732" stroke-width="1.6">
 <path d="M161 17Q137 16 143 39Q148 55 158 56L157 68L140 77L139 130L145 126L150 90L151 118L150 155L160 157L160 126L165 157L174 156L169 113L170 83L177 126L181 125L178 75L165 68L164 57Q181 48 178 30Q178 17 161 17Z"/>
 <path d="M145 36q6-4 11 1q-7 5-11-1M165 37q6-5 11-2q-3 6-11 2" fill="#393732"/>
 <path d="M157 49l8-1M142 129l-1 7m3-8v7m35-11v8m-2-8l-1 8"/>
 </g></svg>
 <figcaption>PRINTED TO SCALE • MODEL E-6</figcaption></figure>
 <div class="es-sheet-tools"><button data-lamp aria-pressed="false">Hold up to lamp</button><button data-turn-sheet aria-expanded="false">Turn it round once</button></div>
 <p data-watermark hidden>There’s a face on the blank side when the light comes through. On the other side the ink sits right in the grain of the paper.</p>
 <section data-sheet-back hidden><p><b>Printer’s proof • adult example</b></p><p>I got seven of these back in the carton. Same little bald head, hands down by the knees. I thought the kids had all seen the same man.</p>
 <p>Then I tried to draw my husband in the space they give you. He came out just the same. I did give him his good tie.</p><p>It’s very thin stock. Try the lamp with the <b>blank side</b> facing you. Now imagine doing this with the sheet propped up against a classroom window. — Lois</p>
 ${
   late(s)
     ? `<article><b>Bellwater order book • autumn 1964</b><p>Room 31. One set of folded sheets. Substitute string sets until mains outlet is fitted. Include reverse views and the animal supplement.</p>
 ${reply ? (deliveryIsAvailable(reply.availableAt, s.gameTime) ? `<p>Darren replied privately. His mother’s book stays with her.</p>` : "Stock number sent. Check Orbit Mail later.") : "<button data-es-raven>Send Raven just the catalogue number</button>"}</article>`
     : ""
 }
 </section>
 <footer>${go(booklet, "Staff copy")} ${go(catalogue, "Sale list")}</footer></main>`;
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
    summary:
      "Lois’s school surplus list. Old classroom equipment, craft materials and a listening lesson from Bellwater.",
    searchTerms: listed
      ? ["evening street", "school supply catalogue", "lending cupboard", "school surplus", "classroom", "lesson"]
      : [],
  };
}
export const streetPages: Record<string, PageDefinition> = {
  [catalogue]: page(catalogue, "The Lending Cupboard • Evening Street", index, true),
  [lesson]: page(lesson, "Evening Street • Lesson 4", player),
  [repair]: page(repair, "Lois’s Saturday repairs", bench),
  [booklet]: page(booklet, "E-6 • Teacher’s packet", instructions),
  [drawing]: page(drawing, "E-6 • Folded sheet", fold),
};

export function testBox(line: boolean, drum: boolean, key: boolean) {
  // The school cord plays the record. Five latching contacts and the pupil key have local power.
  const lamps = [...(drum ? order : []), ...(key ? [6] : [])];
  return { lamps, proof: line ? null : drum && !key ? "es_alone" : !drum && key ? "es_single" : null };
}

export function writeRaven(s: GameState) {
  if (
    !late(s) ||
    s.currentUrl !== drawing ||
    !s.flags.es_fold ||
    !s.flags.es_solved ||
    s.directMessages.some((m) => m.id === "es-raven-out")
  )
    return;
  const createdAt = s.gameTime;
  const common = { ownerId: "darkraven_xx", channel: "email" as const, createdAt };
  s.directMessages.push(
    {
      ...common,
      id: "es-raven-out",
      role: "player",
      author: s.playerName || "Player",
      subject: "Common Room, E-6",
      text: "Check the 1963–64 school catalogue. Evening Street, E-6. I’m sending the stock number only.",
    },
    {
      ...common,
      id: "es-raven-in",
      role: "owner",
      author: "xX_DarkRaven_Xx",
      subject: "re: common room, e-6",
      availableAt: scheduleReplyAt("darkraven_xx", "email", createdAt),
      linkUrl: drawing,
      linkLabel: "Read the school order again",
      text:
        "mom got the number off the little envelope in the back. same one. she says thank you for asking this way.\n\n" +
        "they didn’t have the electric set. the teacher would point at five kids in turn and they were supposed to put a hand up even if they couldn’t hear a thing through the string. mom got to be one of the five. she never told me that part.\n\n" +
        (s.flags.shift_spoke
          ? "i keep thinking about how fast you answered when the box said my name."
          : "you kept quiet when the box said my name. i asked her what happened to the kids who did that.") +
        "\n\nshe says they took the last kid out in the hall and asked who he’d heard. then they took the other five out one at a time and asked them the same thing.\n\nthey knew those five had been told to pretend. why did they need five more drawings?",
    },
  );
  remember(
    s,
    "es-stock",
    "Sent Darren the stock number from Bellwater’s order book. Nobody else needs to see the drawing.",
  );
}

// Only the button starts audio. The record contains room tone, no spoken words.
function record(volume: number) {
  if (!volume || !window.AudioContext) return;
  const audio = new AudioContext();
  void audio.resume();
  const start = audio.currentTime;
  const gain = audio.createGain();
  gain.gain.value = Math.min(1, volume / 100) * 0.14;
  gain.connect(audio.destination);
  const bed = audio.createBuffer(1, 8 * audio.sampleRate, audio.sampleRate);
  const samples = bed.getChannelData(0);
  let low = 0;
  for (let i = 0; i < samples.length; i++) {
    low = low * 0.94 + (Math.random() - 0.5) * 0.085;
    samples[i] = low + Math.sin((i * 120 * Math.PI) / audio.sampleRate) * 0.09;
  }
  const source = audio.createBufferSource();
  source.buffer = bed;
  source.connect(gain);
  source.start(start);
  function tone(sec: number, hz: number, length: number, level: number) {
    const wave = audio.createOscillator(),
      amp = audio.createGain();
    wave.frequency.value = hz;
    amp.gain.setValueAtTime(level, start + sec);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + sec + length);
    wave.connect(amp).connect(gain);
    wave.start(start + sec);
    wave.stop(start + sec + length);
  }
  for (let i = 1; i <= 5; i++) tone(i, 340, 0.055, 0.4);
  tone(8, 865, 0.8, 0.72);
  tone(8, 1742, 0.6, 0.19);
  window.setTimeout(() => {
    if (audio.state !== "closed") void audio.close();
  }, 9000);
  return audio;
}
interface Trial {
  owner: GameState;
  lit: number[];
  timer: number;
  audio?: AudioContext;
}
let trial: Trial | undefined;
function showLamps(root: HTMLElement, lit: number[]) {
  root
    .querySelectorAll<HTMLElement>("[data-bulb]")
    .forEach((el) => el.classList.toggle("es-on", lit.includes(Number(el.dataset.bulb))));
}
function paint(root: HTMLElement, t: Trial) {
  showLamps(root, t.lit);
  const on = t.lit.includes(6);
  root.querySelectorAll<HTMLButtonElement>("[data-press],[data-key]").forEach((el) => (el.disabled = on));
  root.querySelector<HTMLButtonElement>("[data-begin]")!.disabled = true;
  root.querySelector<HTMLElement>("[data-es-result]")!.hidden = true;
  root.querySelector("output")!.textContent =
    "[Hiss and low hum] " + (t.lit.length ? "[Click] Windows lit: " + t.lit.join(", ") : "All dark.");
}
function play(s: GameState, save: () => Promise<unknown>, render: () => void) {
  if (trial) return;
  const t: Trial = (trial = { owner: s, lit: [], timer: 0, audio: record(s.settings.musicVolume) });
  let beat = 0;
  t.timer = window.setInterval(() => {
    const root = document.querySelector<HTMLElement>(".browser-viewport .es-play");
    if (!root || trial !== t || s.currentUrl !== lesson) {
      clearInterval(t.timer);
      if (trial === t) {
        if (t.audio && t.audio.state !== "closed") void t.audio.close();
        trial = undefined;
      }
      return;
    }
    if (beat < order.length) t.lit.push(order[beat]);
    beat++;
    paint(root, t);
    if (beat < 8) return;
    window.clearInterval(t.timer);
    trial = undefined;
    const answered = t.lit.includes(6);
    if (!s.flags.es_tried) {
      s.flags.es_tried = true;
      s.flags.es_answered = answered;
      remember(
        s,
        "es-lesson",
        "Evening Street. Five lights came on through the hiss. " +
          (answered ? "I pressed my key too." : "I was the only one who didn’t answer."),
      );
      void save();
    }
    render();
    const page = document.querySelector<HTMLElement>(".es-play");
    if (!page) return;
    showLamps(page, t.lit);
    page.querySelector("output")!.textContent =
      "[Bell] " + (answered ? "All six answered." : "Five answered. One silent.");
    page.querySelector("[data-es-result] button")?.scrollIntoView({ block: "nearest" });
  }, 1000);
}
export function bindStreet(s: GameState, save: () => Promise<unknown>, render: () => void, active: boolean) {
  const root = document.querySelector<HTMLElement>(".browser-viewport .es");
  if (trial) {
    if (!active || !root?.classList.contains("es-play") || s !== trial.owner) {
      clearInterval(trial.timer);
      if (trial.audio && trial.audio.state !== "closed") void trial.audio.close();
      trial = undefined;
    } else paint(root, trial);
  }
  if (!root) return;
  root.querySelector("[data-begin]")?.addEventListener("click", () => {
    play(s, save, render);
    if (trial) paint(root, trial);
    root.querySelector(".es-console")?.scrollIntoView({ block: "nearest" });
  });
  root.querySelectorAll("[data-press],[data-key]").forEach((el) =>
    el.addEventListener("click", () => {
      if (!trial || trial.lit.includes(6)) return;
      trial.lit.push(6);
      paint(root, trial);
    }),
  );
  root.querySelector("[data-wind]")?.addEventListener("click", () => {
    const check = (id: string) => root.querySelector<HTMLInputElement>("[data-" + id + "]")!.checked;
    const { lamps, proof } = testBox(check("line"), check("drum"), check("push"));
    showLamps(root, lamps);
    root.querySelector("output")!.textContent =
      (check("line") ? "School line still connected. " : "Line out. ") +
      (lamps.length ? "Lights in order: " + lamps.join(" → ") : "All dark.") +
      (proof
        ? " Test recorded."
        : check("line")
          ? " Try taking the cord out."
          : lamps.length
            ? " Try the drum and the key separately."
            : " Try the ivory key.");
    if (!proof || s.flags[proof]) return;
    s.flags[proof] = true;
    root.querySelector('[data-test-note="' + proof + '"]')?.classList.add("checked");
    if (s.flags.es_single && s.flags.es_alone) {
      s.flags.es_solved = true;
      remember(
        s,
        "es-brass",
        "The school cord only ran the speaker. Five brass contacts played the other five children. The only real answer came from the last house.",
      );
      const end = root.querySelector<HTMLElement>("[data-es-end]")!;
      end.hidden = false;
      end.scrollIntoView({ block: "nearest" });
    }
    void save();
  });
  const sheet = root.querySelector<HTMLElement>(".es-paper");
  const updateLamp = () => {
    const through = root.classList.contains("backlit") && !root.classList.contains("turned");
    root.querySelector<HTMLElement>("[data-watermark]")!.hidden = !through;
    sheet!
      .querySelector("svg")!
      .setAttribute(
        "aria-label",
        through
          ? "An outline of the printer’s example shows through the blank paper between the folds."
          : root.classList.contains("turned")
            ? "A tall, thin person with a bald head and long arms."
            : "A tall narrow drawing space between two creases.",
      );
    if (through && !s.flags.es_lamp) {
      s.flags.es_lamp = true;
      remember(
        s,
        "es-lamp",
        "The printer put the sample on the back. In front of a light the paper makes a tracing sheet.",
      );
      void save();
    }
  };
  root.querySelector<HTMLButtonElement>("[data-lamp]")?.addEventListener("click", (ev) => {
    const el = ev.currentTarget as HTMLButtonElement;
    const on = root.classList.toggle("backlit");
    el.setAttribute("aria-pressed", String(on));
    el.textContent = on ? "Lower the sheet" : "Hold up to lamp";
    updateLamp();
  });
  root.querySelector<HTMLButtonElement>("[data-turn-sheet]")?.addEventListener("click", (ev) => {
    const el = ev.currentTarget as HTMLButtonElement;
    const turned = root.classList.toggle("turned");
    el.textContent = turned ? "Show the blank side" : "Turn it round once";
    el.setAttribute("aria-expanded", String(turned));
    root.querySelector<HTMLElement>("[data-sheet-back]")!.hidden = !turned;
    updateLamp();
    if (turned && (!s.flags.es_fold || (late(s) && !s.flags.es_order_seen))) {
      s.flags.es_fold = true;
      if (late(s)) {
        s.flags.es_order_seen = true;
        remember(s, "es-order", "Lois clipped a 1964 order from Room 31 to the pupil’s sheet. Darren can check the number without putting his mother’s drawings online.");
      }
      remember(
        s,
        "es-fold",
        "Seven children drew the same tall stranger. The narrow folds and the marks for the head and feet leave little room for anyone else.",
      );
      void save();
    }
    if (turned && late(s)) root.querySelector("[data-sheet-back] article")?.scrollIntoView({ block: "nearest" });
  });
  root.querySelector("[data-es-raven]")?.addEventListener("click", (ev) => {
    writeRaven(s);
    root.querySelector(".es-pencil")!.textContent = schoolNotice(s);
    (ev.currentTarget as HTMLButtonElement).replaceWith("Stock number sent. Check Orbit Mail later.");
    void save();
  });
}
