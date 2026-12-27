import type { GameState, PageDefinition } from "./types";
import { deliveryIsAvailable, scheduleReplyAt } from "./reply-scheduling.ts";
import { remember } from "./journal.ts";

const room = new URL("../assets/images/roomcam/window.png", import.meta.url).href;
const night = new URL("../assets/images/roomcam/street.png", import.meta.url).href;
const day = new URL("../assets/images/roomcam/day.png", import.meta.url).href;
const shop = "web://sofasafari.furn/home";
export const camUrl = "web://sofasafari.furn/cam/index.htm";
const host = "web://junior.freeport.net/";
const watch = host + "~houseguest/regular.htm";
const bench = host + "~houseguest/twoshot.htm";
const phones = host + "~nickel/loop.htm";
const log = host + "~houseguest/sat.old";
const more = (url: string, title: string) => `<button type="button" data-nav="${url}">${title}</button>`;
const clean = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
function withdrawn(s: GameState) {
  const reply = s.directMessages?.find((m) => m.id === "roomcam-in");
  return !!reply && deliveryIsAvailable(reply.availableAt, s.gameTime);
}
export function storeButton(s: GameState) {
  return `<aside class="rc-promo">${more(camUrl, "▣   ROOM•CAM   ’97")} ${withdrawn(s) ? "Notice about our old window camera — Sylvia" : "Our showroom never closes! • A new picture every minute"}</aside>`;
}
const times = ["23:39", "23:40", "23:41"];
// The two exposures share the shop scene. In B the street light comes on.
// Screen blend models light bounced off the glass. Difference removes unchanged pixels.
function exposure(i: number) {
  return `<span class="rc-shot ${i === 2 ? "rc-out" : ""}"><img alt="" src="${room}">${i === 1 ? `<img class="rc-glare" alt="" src="${night}">` : ""}</span>`;
}
const desc = [
  "A lamp lights an empty floral sofa and a television.",
  "A pale woman looks straight out from the space between the sofa and television. There is a blue smudge at her shoulder.",
  "The lamp has gone out. The room looks empty.",
];
function pickup(s: GameState) {
  if (withdrawn(s)) return correction();
  return `<main class="rc showroom">
 <header><i>SOFA SAFARI</i><strong>Room<span>Cam</span></strong><small>900 Warehouse Loop • West window</small></header>
 <div class="rc-flex"><section class="rc-set">
 <div class="rc-screen" role="img" aria-label="${desc[0]}">${exposure(0)}<time>11/08/97 &nbsp; 23:39</time></div>
 <div class="rc-strip">${times.map((t, i) => `<button data-still="${i}" aria-pressed="${!i}">${t}</button>`).join("")}</div>
 <output aria-live="polite">1 of 3 • after closing</output></section>
 <aside><b>NOW IN THE ROOM</b><div class="rc-count">02</div><p>${clean(s.playerName || "Guest")}<br>HouseGuest</p>
 <p>Click the times to see our floor models under different lighting!</p>
 <small>Last upload<br>Sat 08 Nov 1997<br>11:41 PM</small></aside></div>
 <p>Pick the couch you like and call in the morning. Please don’t ask the delivery boys to throw in the lady. I’ve had that one three times today. — Sylvia</p>
 <footer>${more(watch, "HouseGuest’s unofficial RoomCam club")} ${more(shop, "Visit the outlet")}</footer></main>`;
}
function fan(s: GameState) {
  return `<main class="rc regular"><small>OPTIMIZED FOR 800 × 600 &nbsp; / &nbsp; BLACKOUT YOUR ROOM FIRST</small>
 <h1>she looks back</h1>
 <div class="rc-crop" role="img" aria-label="Detail of the woman from the middle photograph">${exposure(1)}</div>
 <p>i watched that room for nineteen nights before she looked straight at me. see her hand? that’s how i knew she could hear.</p>
 <p>the store says the burglar alarm was on all night. the front door was chained from the inside. fine by me.</p>
 <p>if your copy’s too dark, use my little program. take two pictures with the <em>same light on the couch</em> and knock out everything that stayed put. that blue thing comes out funny. try reading it in a mirror.</p>
 ${more(bench, "Run TwoShot 1.1")} ${more(camUrl, "Original camera")}
 <hr><small>11/09 • hit counter busted again</small>
 <p>people keep asking how i’m still in the room after i log off. i wrote the counter for sylvia. first slot uses your Orbit sign-in. second slot is my name typed right into the page. two looks friendlier than one.</p>
 <footer>${more(phones, "nickel’s field guide")} ${more(log, "Saturday chat backup")}</footer>${s.flags.rc_found ? "<p>TwoShot • comparison saved.</p>" : ""}</main>`;
}
const options = (n: number) =>
  times
    .map(
      (t, i) =>
        `<option value="${i}" ${n === i ? "selected" : ""}>${t} — ${["lamp on", "lamp on", "lamp off"][i]}</option>`,
    )
    .join("");
function workstation(s: GameState) {
  const done = !!s.flags.rc_found;
  return `<main class="rc bench"><header>◩ &nbsp; TwoShot 1.1 &nbsp; – &nbsp; WAREHOUSE.WIN</header>
 <div class="rc-tools"><label>Base <select data-rc-base>${options(0)}</select></label>
 <label>Compare <select data-rc-other>${options(done ? 1 : 2)}</select></label>
 <label><input type="checkbox" data-rc-diff ${done ? "checked" : ""}> Difference</label>
 <label><input type="checkbox" data-rc-flip ${done ? "checked" : ""}> Mirror</label>
 <label><input type="checkbox" data-rc-zoom> Loupe ×3</label></div>
 <div class="rc-screen" data-comparison role="img" aria-label="Camera comparison"></div>
 <output aria-live="polite"></output>
 <div data-rc-next hidden>That blue sign says PHONE. Who has a telephone bolted to a living room wall? ${more(phones, "Check Nickel’s payphone directory ›")}</div>
 <details><summary>Help • isolating an object</summary>Choose two different frames with the same room lighting. Difference cancels whatever didn’t change. If letters run backwards, tick Mirror.</details>
 <footer>${more(watch, "Back to the club")} ${more(camUrl, "Camera")}</footer></main>`;
}
function field(s: GameState) {
  return `<main class="rc field"><header>☎<div><b>NICKEL’S COIN PHONE CENSUS</b><br>South district • Warehouse Loop • compiled on foot</div></header>
 <p>Twenty-seven miles in one pair of good shoes. My sister says just use the book. The book doesn’t tell you which ones ring.</p>
 <section><img src="${day}" alt="Blue PHONE sign and an overhead strip light on brick beside door 901."><small>WEST SIDE OF LOOP • No. 901 • photographed 9/97</small></section>
 <p>The furniture store at <b>900</b> has its camera clamped to a pole on the pavement, pointed through the shop window. I stood by the camera to take this one facing the other way.</p>
 <p>My shorthand • <b>IN</b> takes incoming calls. <b>OUT</b> lets you dial out. Numbers removed by request.</p>
 <table><thead><tr><th>Site</th><th>Service</th><th>My notes</th></tr></thead><tbody>
 <tr><td>898 • tire bay</td><td>IN / OUT</td><td>Red hood. Hidden behind the tire rack.</td></tr>
 <tr><td>900 • sales desk</td><td>OUT</td><td>Beige tabletop. Locked up at eight.</td></tr>
 <tr><td>901 • laundry</td><td>IN / OUT</td><td>Blue sign. Light comes on when you step up. Linen crew gets a break at 11:40 PM.</td></tr>
 </tbody></table>
 <p>${s.flags.rc_found ? "Which phone would show up backwards in the glass at 11:40 PM?" : "Looking for the blue sign? Compare the RoomCam pictures in TwoShot first."}</p>
 ${s.flags.rc_found ? [898, 900, 901].map((n) => `<button data-line-site="${n}">Check ${n}</button>`).join("") : ""}
 <output aria-live="polite"></output>
 <div data-rc-match ${s.flags.rc_line ? "" : "hidden"}>901 • Sylvia says people kept asking for this number. The club saved a copy of that night’s messages. ${more(log, "Read the Saturday backup ›")}</div>
 <footer>${more(bench, "TwoShot")} ${more(watch, "HouseGuest")}</footer></main>`;
}
function chat(s: GameState) {
  if (!s.flags.rc_line)
    return `<main class="rc regular"><h2>SAT.OLD</h2><p>Nickel filed the backup under the street number of the phone. Check the listing against the picture first.</p>${more(bench, "TwoShot")} ${more(phones, "Field guide")}</main>`;
  return `<main class="rc spool"><header>#ROOM • 08 NOV 1997 • LOCAL TIME<br>Log recovered from Nickel’s disconnect buffer.</header>
 <p>23:37:45 &lt;cotton&gt; she gets her break in two minutes<br>
 23:38:12 &lt;HouseGuest&gt; five bucks says i can make her look right at us<br>
 23:38:35 &lt;nickel&gt; you’re still on the computer. your mom had the other line taken out<br>
 23:38:54 &lt;HouseGuest&gt; i only have to type. cotton’s got two lines<br>
 23:39:25 &lt;cotton&gt; okay it’s ringing. hold on<br>
 23:39:34 &lt;cotton&gt; got her. what do i say<br>
 23:39:49 &lt;HouseGuest&gt; tell her the man in the window wants his coat back<br>
 23:40:16 &lt;nickel&gt; there she is<br>
 23:40:21 &lt;cotton&gt; i think she’s crying<br>
 23:40:30 &lt;HouseGuest&gt; save as. hurry.<br>
 23:40:42 &lt;cotton&gt; i’m hanging up<br>
 23:41:02 *** nickel has left #ROOM</p>
 ${
   s.flags.rc_report
     ? withdrawn(s)
       ? more(camUrl, "Sylvia’s notice")
       : "Sent to Sylvia. Check your mail later."
     : `<form data-rc-report><b>Write to Sylvia • attach comparison and log</b>
 <label>Who actually placed the call? <select name="who" required><option value="">Choose…</option><option>HouseGuest</option><option>cotton</option><option>nickel</option></select></label>
 <label>Where was the woman? <select name="where" required><option value="">Choose…</option><option>Inside 900</option><option>Outside 901</option><option>Behind 898</option></select></label>
 <button>Send privately to Sylvia</button><output role="status"></output></form>`
 }
 <footer>${more(phones, "Check the phone")} ${more(bench, "Check the picture")}</footer></main>`;
}
function correction() {
  return `<main class="rc showroom"><header><i>SOFA SAFARI</i><strong>Camera off</strong></header>
 <h2>A note about the west window</h2><p>The woman in our picture worked across the road at the laundry. Someone watching this page called the public phone as she came out for her break. The glass caught her reflection when she turned to look over here.</p>
 <p>We called the picture “Our Regular” on a sale flyer. I signed off on a run of two thousand. We’ve taken down the camera page and asked the club to take their copy down too.</p>
 <p>She asked me to say one thing in her own words.</p>
 <blockquote>“I saw the back of a man’s head in there. I could see his ear and the little white part in his hair. It took me a long time to work out it was the back of my own hand holding the phone.”</blockquote>
 <p>— Sylvia, sales floor</p>${more(shop, "Return to the store")}</main>`;
}
function page(url: string, title: string, render: PageDefinition["render"], listed = false): PageDefinition {
  return {
    url,
    title,
    site: "directory",
    ownerId: "orbit_guide",
    listed,
    searchable: listed,
    summary: listed
      ? "Sofa Safari’s old showroom webcam. Floor samples at night and the RoomCam club."
      : "Saved member files • November 1997.",
    searchTerms: listed ? ["webcam", "roomcam", "web cam", "sofa safari", "ghost", "camera"] : [],
    render,
  };
}
export const roomPages: Record<string, PageDefinition> = {
  [camUrl]: page(camUrl, "Sofa Safari • RoomCam ’97", pickup, true),
  [watch]: page(watch, "HouseGuest’s RoomCam Club", fan),
  [bench]: page(bench, "TwoShot 1.1", workstation),
  [phones]: page(phones, "Nickel’s coin phone census", field),
  [log]: page(log, "Saturday buffer • #ROOM", chat),
};

export function reportCam(s: GameState, who: string, where: string) {
  if (!s.flags.rc_line || !s.flags.rc_found || s.flags.rc_report || s.currentUrl !== log) return "";
  if (who !== "cotton")
    return who === "HouseGuest"
      ? "Who had a free line? The person giving directions had to stay online."
      : "Nickel saved the log. Look for the person who ends the call.";
  if (where !== "Outside 901")
    return "Check the light and the service column in Nickel’s guide. Which phone could ring after closing?";
  const createdAt = s.gameTime;
  const common = { ownerId: "sofa_sylvia", channel: "email" as const, createdAt };
  s.directMessages.push(
    {
      ...common,
      id: "roomcam-out",
      role: "player",
      author: s.playerName || "Player",
      subject: "The woman in the west window",
      text: "I compared the two pictures. The window reflected the phone at 901. Somebody going by cotton rang it while HouseGuest told them what to say. I’ve attached the comparison and the club log. Could you take the picture down?",
    },
    {
      ...common,
      id: "roomcam-in",
      role: "owner",
      author: "SofaSafariSylvia",
      subject: "Re: The woman in the west window",
      availableAt: scheduleReplyAt("sofa_sylvia", "email", createdAt),
      linkUrl: camUrl,
      linkLabel: "Read Sylvia’s notice",
      text: "I knew who you meant before I got the second file open. She came in once carrying one of our flyers folded down to the size of a stamp. She asked how far away people could see it from. I thought she meant the print. I got her a larger copy.\n\nShe’s on days now. I took my lunch over there. We wrote the notice on the back of a price card and I put it up in place of the pictures. The club address bounced.\n\nThank you for sending this straight to me.\nSylvia",
    },
  );
  s.flags.rc_report = true;
  remember(
    s,
    "rc-report",
    "Sent Sylvia the RoomCam log. Somebody rang the payphone to make a woman look toward the camera. The club had been taking bets.",
  );
  return "";
}

// Bind only inside the active page. Switching photos never counts as a new visit.
export function bindRoomcam(s: GameState, save: () => Promise<unknown>, render: () => void) {
  const root = document.querySelector<HTMLElement>(".browser-viewport .rc");
  if (!root) return;
  const out = root.querySelector("output");
  const screen = root.querySelector<HTMLElement>(".rc-screen");
  const stills = root.querySelectorAll<HTMLButtonElement>("[data-still]");
  const setFrame = (i: number) => {
    if (!screen || !out) return;
    stills.forEach((el, n) => el.setAttribute("aria-pressed", String(n === i)));
    screen.innerHTML = exposure(i) + "<time>11/08/97 &nbsp; " + times[i] + "</time>";
    screen.setAttribute("aria-label", desc[i]);
    out.textContent = ["1 of 3 • after closing", "2 of 3 • 312 requests", "3 of 3 • display timer off"][i];
    if (i === 1 && !s.flags.rc_seen) {
      s.flags.rc_seen = true;
      remember(
        s,
        "rc-seen",
        "Sofa Safari, 11:40 at night. A woman in a pale coat in the middle picture. The club has a tool for comparing frames.",
      );
      void save();
    }
  };
  stills.forEach((el, n) => el.addEventListener("click", () => setFrame(n)));
  if (screen?.hasAttribute("data-comparison") && out) {
    const base = root.querySelector<HTMLSelectElement>("[data-rc-base]")!;
    const other = root.querySelector<HTMLSelectElement>("[data-rc-other]")!;
    const diff = root.querySelector<HTMLInputElement>("[data-rc-diff]")!;
    const flip = root.querySelector<HTMLInputElement>("[data-rc-flip]")!;
    const update = () => {
      const a = Number(base.value),
        b = Number(other.value);
      const pair = a !== b && a !== 2 && b !== 2;
      const clear = pair && diff.checked && flip.checked;
      screen.innerHTML = (diff.checked ? exposure(a) : "") + exposure(b);
      screen.classList.toggle("rc-subtract", diff.checked);
      screen.classList.toggle("rc-mirror", flip.checked);
      out.textContent = !diff.checked
        ? "Previewing Compare. Difference subtracts the Base image."
        : a === b
          ? "Identical frames cancel to black. Try a different minute."
          : !pair
            ? "The lamp changed. Try two pictures taken before lights out."
            : !flip.checked
              ? "A pale coat and a blue sign. The lettering reads ENOHP."
              : "Blue sign • PHONE. The woman has a receiver to her ear.";
      screen.setAttribute("aria-label", diff.checked ? out.textContent : desc[b]);
      root.querySelector<HTMLElement>("[data-rc-next]")!.hidden = !clear;
      if (clear && !s.flags.rc_found) {
        s.flags.rc_found = true;
        remember(
          s,
          "rc-found",
          "Turned over the RoomCam difference picture. The blue sign reads PHONE. Nickel kept a list of payphones on Warehouse Loop.",
        );
        void save();
      }
    };
    root.querySelectorAll("select,input").forEach((el) => el.addEventListener("change", update));
    update();
  }
  root.querySelectorAll<HTMLElement>("[data-line-site]").forEach((el) =>
    el.addEventListener("click", () => {
      if (!s.flags.rc_found || !out) return;
      const site = el.dataset.lineSite;
      out.textContent =
        site === "898"
          ? "This one rings, but its hood is red and the tires block the view."
          : site === "900"
            ? "Nobody could ring the sales desk phone from outside. Check the IN column."
            : "Match • blue sign, strip light, 11:40 break.";
      if (site !== "901") return;
      root.querySelector<HTMLElement>("[data-rc-match]")!.hidden = false;
      if (!s.flags.rc_line) {
        s.flags.rc_line = true;
        remember(
          s,
          "rc-line",
          "The phone outside the laundry at 901 could take calls. Its light came on when someone approached. The shop window at 900 was a mirror.",
        );
        void save();
      }
    }),
  );
  root.querySelector<HTMLFormElement>("[data-rc-report]")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget as HTMLFormElement);
    const error = reportCam(s, String(data.get("who")), String(data.get("where")));
    if (error && out) {
      out.textContent = error;
      return;
    }
    void save();
    render();
  });
}
