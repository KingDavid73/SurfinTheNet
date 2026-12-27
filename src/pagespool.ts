import { townRolls } from "./pagespool-town.ts";
import type { GameState, PageDefinition } from "./types";
import { remember } from "./journal.ts";
import { busOffice, ride } from "./last-bus.ts";
import { camUrl } from "./roomcam.ts";
import { catalogue } from "./evening-street.ts";
import { clipping } from "./tomorrow.ts";

const root = "web://stacks.bellwater.lib/";
export const spool = root + "pagespool";
export const loose = root + "loose-ends";
const go = (url: string, label: string) => `<button type="button" data-nav="${url}">${label}</button>`;
const reel = (key: string, view = "both") => root + key + "/" + view;
const disc = root + "sound-bin";
const dino = `<svg viewBox="0 0 40 24" width="120" shape-rendering="crispEdges" aria-hidden="true"><path fill="#315936" d="M0 21h40v2H0z"/><path fill="#56c644" stroke="#132a0e" d="M1 9l4 4h3l4-5h9l3 3h2V3h3V1h7v2h3v5h-9v9h-5v4h-5v-5h-6v5H9v-5H5z"/><path fill="white" d="M30 2h3v3h-3z"/><path d="M31 3h2v2h-2z"/></svg>`;
type Print = { date: string; body: string };
export type Roll = {
  retired?: boolean;
  key: string;
  name: string;
  url: string;
  alias: string;
  prints: [Print, Print];
};
const rolls: Roll[] = [
  {
    key: "lizard",
    name: "Darren’s Dinosaur Pit",
    url: "web://raven.web/home",
    alias: "darkraven dinosaur darren ravenwood void",
    prints: [
      {
        date: "06 MAY 95",
        body: `<h2>DARREN’S DINOSAUR PIT</h2>${dino}<p>I did the feet myself. My dad did the tail but it should be OFF THE GROUND. He says I can fix it when I buy my own mouse.</p>
<b>HEAR A GIANT WALK</b><p class="ps-error">[sound missing • bigfoot.wav]</p>
<p>Turn the bass up till the spoon moves in your cereal. We got it on the third try because the first two times I laughed.</p><p>Thank you to Chip for letting us use the microphone in the store after closing.</p>${go(reel("barn"), "The place with the microphone")}`,
      },
      {
        date: "12 SEP 96",
        body: `<h2>THE PIT HAS MOVED</h2><p>The museum wrote back!!! They don’t know what one sounded like either.</p>
<p>People keep writing to tell me about the ape man. I changed the name of the sound to <b>STOMP.WAV</b>. Same recording. The computer shop still has it on the disc under the OLD name.</p>
<p>Dad keeps playing it when I have people over. I have taken the little green plug out of the back.</p><p>Next update will be all black. You have been warned.</p>${go(disc, "Try the library sound bin")}`,
      },
    ],
  },
  {
    key: "barn",
    name: "Byte Barn • Counter specials",
    url: "web://bytebarn.com/home",
    alias: "chip samples shop computer",
    prints: [
      {
        date: "27 JUN 95",
        body: `<h2>BYTE BARN<br>OPEN TIL SIX</h2><b>Bring your own floppy Friday!</b><p>Our first sound sampler is ready. Please try it before you leave the store. We put the write protect sticker over a screw hole on the first dozen.</p>
<p>Corrections to the sleeve</p><ul><li>Door chime • 9,102 bytes</li><li>Giant steps • <b>32,812 bytes</b></li><li>Express train • 52,004 bytes</li></ul><p>Family recordings are free to copy. For the train you have to ask Ed.</p>${go(disc, "Disk 1 • sound bin")}`,
      },
      {
        date: "18 FEB 97",
        body: `<h2>BYTE BARN<br>TRADE IN DAYS</h2><p>Six more people brought in the old sound sampler because a voice comes out of one speaker at the end of the steps. Please stop exchanging these. The voice is on the master.</p>
<p>The replacement sound is a man walking on a gravel drive. It’s the same length down to the byte. I’m the man. I had to take my shoes home in a bag.</p>
<p>Found a blue mitten behind the demo unit. Ask for Chip.</p>${go(reel("air"), "Who’s playing the old one on air?")}`,
      },
    ],
  },
  {
    key: "air",
    name: "91.7 • The sound exchange",
    url: "web://nightsignal.net/home",
    alias: "mira night signal radio",
    prints: [
      {
        date: "11 APR 97",
        body: `<h2>91.7 / TAPE SWAP</h2><p>First night alone at the board. I thanked the same caller twice, once for phoning and once for hanging up.</p>
<p>I played the old computer store disc at half speed. There’s a kid at the end of the dinosaur cut. A man says something first and the kid answers. Somebody called in to say it was a distress signal.</p>
<p>Can whoever made it tell me what he’s saying? — Mira</p>${go(reel("lizard"), "Possible source • The Pit")}`,
      },
      {
        date: "29 AUG 98",
        body: `<h2>91.7 / LOG 41</h2><p>One of you sent me a cassette labelled SILENCE BY THE POND. I put it on to go get coffee. At about forty seconds there’s a terrific splash and a woman says a word that cost me the Saturday shift.</p>
<p>She came by today with a pair of muddy headphones and a pie. We’re going to try it again on dry land.</p>${go(reel("garden"), "Her side of it")}`,
      },
    ],
  },
  {
    key: "garden",
    name: "Juniper • Pond book",
    url: "web://rainbow.gdn/home",
    alias: "rainbow garden frog mira juniper",
    prints: [
      {
        date: "16 AUG 98",
        body: `<h2>~ my first water garden ~</h2><p>Cost so far $14.65 for the liner and $3 for a little ceramic frog who looks like the principal.</p><p>The real frog starts up about a quarter after nine. I’ve borrowed the tape recorder from the language lab. I promised the girl on the radio a minute of him for her station break.</p><p>Note to me. Tie the microphone cord to something.</p>`,
      },
      {
        date: "03 SEP 98",
        body: `<h2>~ pond expenses ~</h2><p>Liner $14.65<br>Frog $3<br>Replacement headphones $26<br>Peaches $4.50</p><p>We sat very still on the back step until eleven. The only sound on the whole tape is Mira whispering “is that him” every time a car goes by.</p>
<p>He started the minute she got in her car. She backed all the way up the drive with the door open and got him on the car phone.</p>${go(reel("air"), "Listen to Mira explain why I owe her a pie")}`,
      },
    ],
  },
  {
    key: "line",
    retired: true,
    name: "Bellwater Library • Dial desk",
    url: "web://bellwater.lib/dial",
    alias: "orbit library modem phone",
    prints: [
      {
        date: "14 NOV 96",
        body: `<h2>ORBIT DEMONSTRATION ROOM</h2><p>November figures • 18 chairs / 23 visitors / 61 households reached.</p><p>Please leave the six terminals connected overnight. Place a folded towel over each speaker before locking up. The sound carries up the book chute into the apartment above.</p><p>For the lady upstairs, a key to the room is in the tea tin. Please sign it out as usual.</p>`,
      },
      {
        date: "21 NOV 96",
        body: `<h2>ERRATUM • NOVEMBER</h2><p>“Households reached” counts successful calls to the demonstration machines. Our six machines answered 61 times. I’ve asked the company to send us a new form.</p>
<p>The towels have been returned to the pool. The lady upstairs says the little tune still comes up through the floor. She can do it on the piano now.</p><p>Next month the terminals move to the branch without an upstairs.</p>${go(reel("planet"), "Original opening announcement")}`,
      },
    ],
  },
  ...townRolls,
];
const cuttings = root + "cuttings";
const folders = [
  {
    key: "mail",
    title: "The last two weekend loans",
    question:
      "The opening committee says two families took part. Can you find both borrowers’ pages that give the same equipment number?",
    pair: ["dot/0", "pike/0"],
    hint: "Check the tag on the blue case. The dates on the pages should be exactly a week apart.",
    note: "Dot and Bob borrowed K–17 a week apart. Orbit counted both families but gave them one mailbox. The library clerk kept the toll slip.",
    body: `<h3>Circulation • carbon of letter sent 10 July 1995</h3>
 <p>I called you at 4:12 on Friday to clear K–17. I have the slip for $1.85 here in front of me. Mr Pike received the boy’s letter on Sunday. Please quit telling Mrs Elkins that I forgot to call.</p>
 <p>On the back of the slip I wrote down what your man said. “Bag empty, all clear.” The boy says he wrote it Saturday. What was I supposed to do, keep calling until he finished writing?</p>
 <p>— Edna</p>
 <hr><b>ORBIT / internal routing • 12 July</b>
 <p>Clerk followed instructions. Emptying a box leaves the old address in service. Both names still point to the card. Issue a separate card per family at once. Reimburse $1.85.</p>
 <p>Keep both names in the demonstration totals. Both families did use the service.</p>
 <p><i>Pencil, in the margin</i> • Starting Monday, send weekly call totals to the carrier. They want to know how often people come back. Can we tell a second visit from a second person yet?</p>
 ${oldLink("desk", "Card instructions")} • ${oldLink("line", "Library’s next set of figures, 1996")}`,
  },
  {
    key: "mitt",
    title: "Claim ticket • Maple Street",
    question: "Pair the finder’s description of the glove with its owner’s description before it came home.",
    pair: ["boots/0", "rail/0"],
    hint: "Both notices say which hand it fits. One explains what the little number is for.",
    note: "Carla’s porch register and Lenny’s railway notice solve the Maple Street lost-and-found. Boots has a permanent pass.",
    body: `<h3>Enclosed with returned property • 28 May</h3>
 <p>Dear Miss Voss,</p><p>You have asked twice what the reward is. I had imagined the eggs covered it but on reflection I see that they were your eggs.</p>
 <p>Herewith one transferable ticket for the entire season. The other pass is for your employee and is good for as long as he lives.</p>
 <div class="ps-pass">✂ &nbsp; KRUSE BRANCH &nbsp; № 007<hr>MR BOOTS &nbsp; • &nbsp; ALL STATIONS<br><small>May occupy one sunlit portion of the right of way.<br>All trains must wait.</small></div>
 <p><i>Filed by Edna</i> • She laminated it at the library. You can see a little orange hair in the corner.</p>${oldLink("rail", "Opening day report")} • ${oldLink("boots", "Carla’s register")}`,
  },
];
function oldLink(key: string, label: string) {
  return go(reel(key), label);
}
function clippings(s: GameState) {
  return rolls.flatMap((r) =>
    r.prints.flatMap((p, i) => {
      const id = reel(r.key, String(i));
      return s.journal?.some((e) => e.id === id)
        ? [{ value: r.key + "/" + i, label: r.name + " • " + p.date, url: id }]
        : [];
    }),
  );
}
function filesDesk(s: GameState) {
  const clips = clippings(s);
  const options = clips.map((c) => `<option value="${c.value}">${c.label}</option>`).join("");
  return `<main class="ps">${heading("Clipping file")}
 <p>Two envelopes turned up loose in the local history boxes. Match the dates and descriptions on the fronts to see what belongs inside. — Edna</p>
 <p>Use <b>Clip to journal</b> above each dated copy in the ${go(spool, "catalogue")}. Choose two clippings here in either order.</p>
 ${folders
   .map(
     (f) => `<section class="ps-folder" data-folder="${f.key}"><h2>${f.title}</h2>
 ${
   s.flags["spool_" + f.key]
     ? f.body +
       (f.key === "mail" && s.flags.continuity_console_unlocked
         ? `<p><b>My note • after reading the controller journal</b></p><p>In 1995 they needed a hundred families for a local number. A year later the carrier wanted calls. I saw what happened when the count fell short. The machine could open a page by itself. I wonder how many people here thought they were writing to a neighbor.</p>`
         : "")
     : `<p>${f.question}</p><form>
 ${["A", "B"].map((letter) => `<label>${letter} <select name="${letter}" required><option value="">Choose clipping…</option>${options}</select></label>`).join("")}
 <button ${clips.length < 2 ? "disabled" : ""}>Check pair</button> <output role="status">${clips.length < 2 ? "Clip two pages first." : ""}</output></form><details><summary>Look at Edna’s pencil marks</summary>${f.hint}</details>`
 }
 </section>`,
   )
   .join("")}
 <h3>My dated copies (${clips.length})</h3>${clips.map((c) => go(c.url, c.label)).join("<br>")}
 </main>`;
}
const libraryMark = `<svg viewBox="0 0 80 56" aria-hidden="true"><path fill="#eabc72" d="M7 20L40 3l33 17zm4 3h58v3H11zM15 28h6v18h-6zm11 0h6v18h-6zm22 0h6v18h-6zm11 0h6v18h-6zM9 48h62v4H9z"/><circle cx="40" cy="14" r="3" fill="#184b44"/><path fill="#fff8d7" stroke="#0c3633" stroke-width="2" d="M40 35Q30 28 9 30v19q20-2 31 6 11-8 31-6V30Q50 28 40 35v19Z"/></svg>`;
const boardMark = `<svg viewBox="0 0 80 56" aria-hidden="true"><path fill="#80ebdf" stroke="#131733" stroke-width="2" d="M4 4h51v32H26L13 47V36H4Z"/><path fill="#ffd180" stroke="#131733" stroke-width="2" d="M31 19h45v26h-8v9l-12-9H31Z"/><path fill="none" stroke="#253056" stroke-width="3" d="M12 13h30M12 20h13M40 28h27M40 35h19"/></svg>`;
const pictures: Record<string, [number, string, string]> = {
  "pike/0": [0, "A beige computer at the end of a wooden dock", "Test roll • before they brought the ribbon"],
  "dot/0": [1, "Computer and breakfast plate on a lace tablecloth", "Kevin took this one"],
  "rail/1": [2, "A train crossing a model trestle", "Bridge inspection • west approach"],
  "boots/1": [3, "An orange cat asleep on a leather mitt", "Our new employee"],
  "boots/0": [4, "A brown dog with a glove in its mouth", "7:02 • the delivery"],
  "garden/0": [5, "A microphone beside a ceramic frog at the pond", "The principal and his microphone"],
  "air/0": [6, "Radio desk with a boom microphone", "Booth 2 / 11:40 PM"],
  "barn/0": [7, "Computers and boxed software at Byte Barn", "Demo aisle • try before you buy"],
  "line/0": [8, "A dark computer lab with glowing screens", "Reference room • closing time"],
};
function printPhoto(key: string) {
  const photo = pictures[key];
  if (!photo) return "";
  const [cell, alt, caption] = photo;
  return `<figure class="ps-print"><button aria-expanded="false" data-print style="--px:${[0.5, 50, 99.5][cell % 3]}%;--py:${[0.5, 50, 99.5][Math.floor(cell / 3)]}%" aria-label="Enlarge photo • ${alt}"><span role="img" aria-label="${alt}"></span></button><figcaption>${caption}</figcaption></figure>`;
}
const heading = (
  title: string,
) => `<header class="ps-head">${title === "Loose Ends" ? boardMark : libraryMark}<div>Bellwater Public Library • Reference Dept.<h1>${title}</h1></div><span aria-hidden="true">${title === "Loose Ends" ? "BBS / 04<br>LOCAL" : "WWW<br>1994–98"}</span></header>
<nav>${go(spool, "PageSpool index")} | ${go(cuttings, "Clipping file")} | ${go(disc, "Sound bin")} | ${go(loose, "Loose Ends BBS")} | ${go("web://home", "OrbitNet")}</nav>`;
const originals = [
  {
    key: "planet",
    url: "web://legacy.orbitos.local/community/homeplanet",
    title: "The hundredth household • Opening Committee",
  },
  {
    key: "boots",
    url: "web://legacy.orbitos.local/community/homeplanet/maple-street",
    title: "May lost property • Porch register",
  },
];
export function oldCopy(url: string) {
  const notice = originals.find((item) => item.url === url);
  if (notice) return `<aside class="ps-stamp">Bellwater Library • ${go(reel(notice.key), notice.title)}</aside>`;
  const roll = rolls.find((r) => r.url === url);
  return roll
    ? `<aside class="ps-stamp">${go(reel(roll.key), "◉◉ Earlier copies at Bellwater Library")}</aside>`
    : "";
}
function index() {
  return `<main class="ps ps-catalogue">${heading("PageSpool")}<p>Local web on deposit • 1994–98. Pick a date or compare both copies. Have two related clippings? ${go(cuttings, "Try Edna’s envelopes.")}</p>
<form data-catalog><label>Address or keyword <input type="search" name="term" placeholder="web:// or a name"></label> <select aria-label="Filter by year" name="year"><option value="">All years</option>${[94, 95, 96, 97, 98].map((y) => `<option value="${y}">19${y}</option>`).join("")}</select> <button>Find</button> <output aria-live="polite">${rolls.length} sites</output></form>
<p data-nothing hidden>No copy on file. Try a shorter address or a person’s name.</p>
${rolls.map((r, i) => `<section class="ps-index" data-roll="${r.key}"><div><span class="ps-number">${String(i + 1).padStart(2, "0")}</span><b>${r.name}</b><br><small>${r.url}</small></div><div>${r.prints.map((p, i) => go(reel(r.key, String(i)), p.date)).join(" ")} ${go(reel(r.key), "Compare »")}</div></section>`).join("")}
<footer>Missing attachment? Try the ${go(disc, "sound bin")}. We kept the shop floppies in a separate drawer.</footer></main>`;
}
function reader(r: Roll, view: string, s: GameState) {
  const notice = originals.find((item) => item.key === r.key && s.visited.includes(item.url));
  return `<main class="ps">${heading("PageSpool")}<section class="ps-controls"><b>${r.url}</b> ${r.retired ? "[discontinued]" : go(r.url, "Live site ↗")}<br>
 ${r.prints.map((p, i) => go(reel(r.key, String(i)), p.date)).join(" ")} ${go(reel(r.key), "Compare copies")}</section>
 <div class="ps-sheets">${r.prints.map((p, i) => (view === "both" || view === String(i) ? `<section><strong>▥ ${p.date} <button data-clip="${reel(r.key, String(i))}">${s.journal?.some((e) => e.id === reel(r.key, String(i))) ? "Clipped" : "Clip to journal"}</button></strong><article class="ps-${r.key}">${(pictures[r.key + "/" + i] ? p.body.replace("</h2>", "</h2>" + printPhoto(r.key + "/" + i)) : p.body).replace('<p class="ps-error">[sound missing • bigfoot.wav]</p>', s.flags.spool_fixed ? sound : '<p class="ps-error">[sound missing • bigfoot.wav]</p>')}</article></section>` : "")).join("")}</div>
 <footer>${notice ? go(notice.url, "Revisit the neighborhood notice") : ""} ${go(cuttings, "Compare my clippings")} • Filed under ${r.name} • ${go(spool, "Return to catalogue")}</footer></main>`;
}

const sound = `<section class="ps-sound"><b>BIGFOOT.WAV • 4 seconds</b> <button data-steps>▶ Replay steps</button>
<p data-caption aria-live="polite">Caption sheet • Two heavy thumps. Two lighter ones in reply.</p>
<details><summary>Read the voices on the last second</summary>MAN (whispering) “Where’s my little one?”<br>BOY (further away) “Right behind you.”<p>Slip in the disk jacket, in Darren’s handwriting</p>
<p>Dad wore his work boots on his hands. I had my little boots from when I was three. It’s supposed to be the big one getting across the river and then the baby stepping in exactly the same places. Please play all four steps.</p></details></section>`;
const files = [
  ["Disk 2", "STOMP.WAV", 32812],
  ["Disk 1", "BIGFOOT.WAV", 52004],
  ["Disk 1", "BIGFOOT.WAV", 32812],
  ["Disk 1", "CHIME.WAV", 9102],
] as const;
function bin(s: GameState) {
  return `<main class="ps">${heading("Sound bin")}<h2>Missing from The Dinosaur Pit</h2>
<p>Darren lent us the pictures but the sound didn’t come across. The name on the first page and the size on the shop’s sleeve should pick out his recording. Two different files on disk 1 have the same name in separate folders.</p>
<p>${go(reel("lizard"), "Darren’s pages")} • ${go(reel("barn"), "Shop bulletins")}</p>
${s.flags.spool_fixed ? sound : `<form data-restore><fieldset><legend>Match the original • size in bytes</legend>${files.map(([disk, name, size], i) => `<label><input type="radio" name="file" value="${i}" required> ${disk} / ${name} / ${size.toLocaleString("en-US")}</label>`).join("")}<button>Attach to my reading copy</button><p role="status"></p></fieldset></form>`}
<footer>${go(spool, "Back to shelf")}</footer></main>`;
}

type Thread = [string, string, string, string, string];
const talk: Thread[] = [
  [
    "Dot",
    "Someone is stealing the bottoms of my letters",
    "Every letter to my sister ends with “I love”. It’s been a month. She’d like to know what.",
    "Chip",
    "Turn the paper over, Dot. You asked me to set the printer to use both sides.",
  ],
  [
    "Nickel",
    "The man who whistles at the pay phone",
    "Every Tuesday he takes the receiver off the hook, whistles once and hangs up. Nobody on the other end. Does that put money back in?",
    "BigBassBob",
    "That’s my brother. He checks his hearing aid against the dial tone. If it squeals he turns it down. You owe him a quarter for last Tuesday.",
  ],
  [
    "Juniper",
    "Anybody know what sort of bird goes BEEP BEEP BEEP at six?",
    "I’d like to draw him for my page. I know he’s yellow because I can see a bit of him over the fence.",
    "RewindRiley",
    "i have a ladder and a bird book and a horrible feeling you’re going to draw a school bus.",
  ],
];
const junior = "web://junior.freeport.net/~";
type Lead = { after: string; seen: string[]; flag: string; target: string; label: string; post: Thread };
const leads: Lead[] = [
  {
    after: "1999-11-24",
    seen: [junior + "kit/index.htm", busOffice, ride],
    flag: "six_ride",
    target: junior + "kit/index.htm",
    label: "Kit’s old address",
    post: [
      "RewindRiley",
      "Did Kit ever finish that bus ride?",
      "We used to crowd round the library computer to watch it. All I get now is a big Not Found. Did anybody keep the address?",
      "Nickel",
      "That’s the same address I have. FreePort sent a letter about start pages a while back. I’ll see if Ma kept it.",
    ],
  },
  {
    after: "1999-12-01",
    seen: ["web://sofasafari.furn/cam/", junior + "houseguest/", junior + "nickel/loop.htm"],
    flag: "rc_found",
    target: camUrl,
    label: "Old store camera",
    post: [
      "SofaSylvia",
      "Foreign objects in the furniture pictures",
      "People still ask about a thing in the window of the old showroom. If you have the catalogue, can you tell me what page they mean?",
      "HouseGuest",
      "some of us spent a whole saturday looking at that room and i couldn’t tell you the color of the couch.",
    ],
  },
  {
    after: "1999-12-08",
    seen: [junior + "lois/"],
    flag: "es_tried",
    target: catalogue,
    label: "Lois’s sales list",
    post: [
      "PaperbirdPam",
      "School surplus",
      "I’m putting together a list of things we did in first grade. Does anybody remember a row of houses the teacher kept under a cloth?",
      "Lois",
      "I had one on my sales list. Please don’t send any more checks for it.",
    ],
  },
  {
    after: "1999-12-15",
    seen: [junior + "directory/"],
    flag: "returns_open",
    target: clipping,
    label: "Kit’s newspaper cutting",
    post: [
      "mall_marla",
      "Which floor did you work on?",
      "Someone at the key stand reunion asked me if I ever covered downstairs. I said I worked there nine years and the only thing downstairs was dirt.",
      "xX_DarkRaven_Xx",
      "oh NOW everybody remembers. kit kept the letters page if anybody wants to check the date.",
    ],
  },
  {
    after: "1999-12-22",
    seen: [spool, root + "lizard/", root + "barn/", disc],
    flag: "spool_fixed",
    target: spool,
    label: "Bellwater Library",
    post: [
      "Mira",
      "I owe somebody an air credit",
      "I’m filling in some blanks on the old tape boxes. Anybody remember a computer store that used to hand out sound effects?",
      "Chip",
      "We kept giving the library our leftovers. Ask at the desk. They kept the paper ads too.",
    ],
  },
];
export function waitingLeads(s: GameState) {
  if (s.flags.loose_quiet) return [];
  return leads.filter(
    (l) =>
      s.gameTime >= l.after + "T19:30:00" &&
      !s.flags[l.flag] &&
      !s.visited.some((u) => l.seen.some((prefix) => u.startsWith(prefix))),
  );
}
function row([who, title, text, reply, answer]: Thread, stamp: string, link = "") {
  return `<details><summary><small>${stamp} / ${who}</small><b>${title}</b> <i>1 reply</i></summary>
 <article>${text}<blockquote><b>${reply} writes</b><p>${answer}</p>${link}</blockquote></article></details>`;
}
function board(s: GameState) {
  const pending = waitingLeads(s);
  const filed = s.flags.loose_quiet
    ? []
    : leads.filter(
        (l) => s.flags["read_" + l.flag] && !pending.includes(l) && s.gameTime >= l.after + "T19:30:00",
      );
  return `<main class="ps ps-board">${heading("Loose Ends")}
<p>Stumped at the reference desk. Please leave the fun of solving these to the next person. — Edna</p>
<section class="ps-filter"><button data-quiet>${s.flags.loose_quiet ? "Show web requests" : "Hide web requests"}</button> ${s.flags.loose_quiet ? "Local chatter only" : "Requests for sites you haven’t visited"}</section>
${pending
  .reverse()
  .map((l) => `<div data-request="${l.flag}">${row(l.post, l.after, go(l.target, l.label))}</div>`)
  .join("")}
${s.flags.spool_fixed ? row(["Chip", "Blue mitten claimed after two years", "Darren came by for a copy of the old recording. Saw the mitten by the register and put it straight in his pocket.", "xX_DarkRaven_Xx", "i have been wearing the other one to scrape the frost off the inside of dad’s windshield. we can do the outside now too."], "Local follow-up", go(disc, "My reading copy")) : ""}
${talk.map((t, i) => row(t, ["1999-11-02", "1999-10-29", "1999-10-21"][i])).join("")}
${filed.length ? `<section class="ps-filed"><h3>Filed requests • sites you visited</h3>${filed.map((l) => row(l.post, l.after, go(l.target, l.label))).join("")}</section>` : ""}
<footer>READ ONLY • To post, see Edna at the main branch. ${go(spool, "Look through old pages")}</footer></main>`;
}
function page(url: string, title: string, render: PageDefinition["render"], tags?: string[]): PageDefinition {
  return {
    url,
    title,
    render,
    ownerId: "orbit_guide",
    site: "directory",
    listed: !!tags,
    searchable: !!tags,
    searchTerms: tags,
    summary: tags?.join(" • ") ?? "Local history collection",
  };
}
export const spoolPages: Record<string, PageDefinition> = {
  [spool]: page(spool, "PageSpool • Bellwater Library", index, [
    "Internet archive",
    "old websites",
    "library",
    "page spool",
    "internet archaeology",
    "snapshots",
    "home planet",
    "old orbit",
    "clipping file",
  ]),
  [loose]: page(loose, "Loose Ends • Investigation board", board, [
    "Community questions",
    "forum",
    "investigation board",
    "hints",
    "BBS",
  ]),
  [cuttings]: page(cuttings, "PageSpool • Clipping file", filesDesk),
  [disc]: page(disc, "PageSpool • Sound bin", bin),
};
for (const roll of rolls)
  for (const view of ["0", "1", "both"]) {
    const url = reel(roll.key, view);
    spoolPages[url] = page(
      url,
      "PageSpool • " + roll.name + " / " + (view === "both" ? "Compare" : roll.prints[Number(view)].date),
      (s) => reader(roll, view, s),
    );
  }

function steps(volume: number) {
  if (!volume || !window.AudioContext) return;
  const ctx = new AudioContext();
  void ctx.resume();
  for (const [i, hz] of [105, 95, 196, 184].entries()) {
    const start = ctx.currentTime + 0.04 + i * 0.68;
    const oscillator = ctx.createOscillator(),
      gain = ctx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(hz, start);
    oscillator.frequency.exponentialRampToValueAtTime(hz * 0.38, start + 0.17);
    gain.gain.setValueAtTime(0.0015 * volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.33);
  }
  window.setTimeout(() => void ctx.close(), 3000);
}
export function bindSpool(s: GameState, save: () => Promise<unknown>, render: () => void) {
  const el = document.querySelector<HTMLElement>(".browser-viewport .ps");
  if (!el) return;
  el.querySelectorAll<HTMLButtonElement>("[data-print]").forEach((button) => {
    button.onclick = () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute(
        "aria-label",
        (open ? "Reduce" : "Enlarge") + " photo • " + button.querySelector("span")!.getAttribute("aria-label"),
      );
      button.closest("figure")!.classList.toggle("ps-large", open);
      button.scrollIntoView({ block: "nearest" });
    };
  });
  el.querySelectorAll<HTMLElement>("[data-request]").forEach((box) => {
    const thread = box.querySelector("details")!;
    const key = "read_" + box.dataset.request;
    thread.ontoggle = () => {
      if (thread.open && !s.flags[key]) {
        s.flags[key] = true;
        void save();
      }
    };
  });
  el.querySelectorAll<HTMLButtonElement>("[data-clip]").forEach((button) => {
    button.onclick = () => {
      const id = button.dataset.clip!;
      const sheet = button.closest("section")!;
      const copy = sheet.querySelector("article")!.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("button,details,figure").forEach((node) => node.remove());
      copy.querySelectorAll("p,li,br,h2").forEach((node) => node.after(" "));
      const date = sheet.querySelector("strong")!.firstChild!.textContent!.trim();
      const address = el.querySelector(".ps-controls b")!.textContent;
      remember(s, id, `PageSpool • ${address} ${date} — ${copy.textContent!.replace(/\s+/g, " ").trim()}`);
      button.textContent = "Clipped";
      void save();
    };
  });
  for (const f of folders) {
    const pair = el.querySelector<HTMLFormElement>('[data-folder="' + f.key + '"] form');
    if (!pair) continue;
    pair.onsubmit = (e) => {
      e.preventDefault();
      const data = new FormData(pair);
      const ids = [String(data.get("A")), String(data.get("B"))];
      const available = clippings(s);
      if (!ids.every((id) => available.some((c) => c.value === id))) return;
      if (!f.pair.every((id) => ids.includes(id))) {
        pair.querySelector("output")!.textContent =
          ids[0] === ids[1]
            ? "That’s one clipping twice."
            : f.pair.some((id) => ids.includes(id))
              ? "One fits. Check the dates and markings on the other."
              : "Neither description matches. Try searching the catalogue for words from the envelope.";
        return;
      }
      s.flags["spool_" + f.key] = true;
      remember(s, "spool-folder-" + f.key, f.note);
      void save();
      render();
      document.querySelector('[data-folder="' + f.key + '"]')?.scrollIntoView({ block: "start" });
    };
  }
  const form = el.querySelector<HTMLFormElement>("[data-catalog]");
  if (form) {
    const input = form.querySelector("input")!;
    const year = form.querySelector("select")!;
    const find = () => {
      const term = input.value
        .trim()
        .toLowerCase()
        .replace(/^(https?|web):\/\//, "")
        .replace(/\/$/, "");
      let count = 0;
      for (const roll of rolls) {
        const match =
          (!year.value || roll.prints.some((p) => p.date.endsWith(year.value))) &&
          [
            roll.name,
            roll.url,
            roll.alias,
            ...roll.prints.flatMap((p) => [p.date, p.body.replace(/<[^>]*>/g, " ")]),
          ].some((t) => t.toLowerCase().replaceAll("–", "-").includes(term.replaceAll("–", "-")));
        el.querySelector<HTMLElement>('[data-roll="' + roll.key + '"]')!.hidden = !match;
        if (match) count++;
      }
      form.querySelector("output")!.textContent = count + " site" + (count === 1 ? "" : "s");
      el.querySelector<HTMLElement>("[data-nothing]")!.hidden = !!count;
    };
    year.onchange = find;
    input.oninput = find;
    form.onsubmit = (e) => {
      e.preventDefault();
      find();
    };
  }
  el.querySelector("[data-quiet]")?.addEventListener("click", () => {
    s.flags.loose_quiet = !s.flags.loose_quiet;
    void save();
    render();
  });
  el.querySelector("[data-steps]")?.addEventListener("click", () => steps(s.settings.musicVolume));
  const restore = el.querySelector<HTMLFormElement>("[data-restore]");
  if (restore)
    restore.onsubmit = (e) => {
      e.preventDefault();
      const pick = files[Number(new FormData(restore).get("file"))];
      if (!pick) return;
      if (pick[1] !== "BIGFOOT.WAV" || pick[2] !== 32812) {
        restore.querySelector("p")!.textContent =
          pick[1] !== "BIGFOOT.WAV"
            ? "That name doesn’t match the missing link. Check the earliest Pit page."
            : "Right name. Check the corrected sizes on the first shop bulletin.";
        return;
      }
      s.flags.spool_fixed = true;
      remember(
        s,
        "pit-steps",
        "Found the missing steps on Byte Barn’s first sampler. The library attached them to my copy of Darren’s Dinosaur Pit. There’s a note in the disk jacket.",
      );
      void save();
      render();
    };
}
