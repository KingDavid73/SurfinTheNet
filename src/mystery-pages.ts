import { desk } from "./night-mail";
import { caseNotice, spliceDesk, signalDesk, hearingDesk } from "./investigations";
import type { GameState, PageComment, PageDefinition } from "./types";
import { BACKCHANNEL_ART } from "./backchannel-art";

const LEGACY_HOME = "web://legacy.orbitos.local/home";
const RAVEN_VAULT = "web://raven.web/vault";
export const RAVEN_CONCLUSION_URL = "web://raven.web/vault/conclusion";
const FAX_HOME = "web://foldedwire.net/home";
const NULL_HOME = "web://index-null.net/home";
const PHASE_TWO_MAIN_MYSTERIES = ["morrow_five", "glass_lake", "quiet_county"];

const MYSTERY_IMAGES = {
  orbitComputer: new URL("../assets/images/generated-cells/orbitos/r1c1.webp", import.meta.url).href,
  orbitModem: new URL("../assets/images/generated-cells/orbitos/r1c2.webp", import.meta.url).href,
  orbitBox: new URL("../assets/images/generated-cells/orbitos/r1c3.webp", import.meta.url).href,
  orbitBooth: new URL("../assets/images/generated-cells/orbitos/r1c4.webp", import.meta.url).href,
  orbitReview: new URL("../assets/images/generated-cells/orbitos/r1c5.webp", import.meta.url).href,
  orbitDiagram: new URL("../assets/images/generated-cells/orbitos/r2c1.webp", import.meta.url).href,
  orbitBrowser: new URL("../assets/images/generated-cells/orbitos/r2c2.webp", import.meta.url).href,
  orbitTeam: new URL("../assets/images/generated-cells/orbitos/r2c3.webp", import.meta.url).href,
  orbitClassroom: new URL("../assets/images/generated-cells/orbitos/r2c4.webp", import.meta.url).href,
  orbitManual: new URL("../assets/images/generated-cells/orbitos/r2c5.webp", import.meta.url).href,
  orbitBridgeSetup: new URL("../assets/images/generated-cells/orbitos/r3c1.webp", import.meta.url).href,
  orbitServers: new URL("../assets/images/generated-cells/orbitos/r3c3.webp", import.meta.url).href,
  orbitOffice: new URL("../assets/images/generated-cells/orbitos/r3c4.webp", import.meta.url).href,
  orbitMail: new URL("../assets/images/generated-cells/orbitos/r4c3.webp", import.meta.url).href,
  redactedMemo: new URL("../assets/images/generated-cells/backchannel/r1c1.webp", import.meta.url).href,
  fencedTower: new URL("../assets/images/generated-cells/backchannel/r1c2.webp", import.meta.url).href,
  numberTape: new URL("../assets/images/generated-cells/backchannel/r1c3.webp", import.meta.url).href,
  markedMap: new URL("../assets/images/generated-cells/backchannel/r1c5.webp", import.meta.url).href,
  terminal: new URL("../assets/images/generated-cells/backchannel/r2c1.webp", import.meta.url).href,
  radioTowers: new URL("../assets/images/generated-cells/backchannel/r2c2.webp", import.meta.url).href,
  weatherStation: new URL("../assets/images/generated-cells/backchannel/r2c3.webp", import.meta.url).href,
  fileCabinet: new URL("../assets/images/generated-cells/backchannel/r2c4.webp", import.meta.url).href,
  punchCard: new URL("../assets/images/generated-cells/backchannel/r2c5.webp", import.meta.url).href,
  dotMatrix: new URL("../assets/images/generated-cells/backchannel/r3c1.webp", import.meta.url).href,
  diagram: new URL("../assets/images/generated-cells/backchannel/r3c2.webp", import.meta.url).href,
  envelope: new URL("../assets/images/generated-cells/backchannel/r3c3.webp", import.meta.url).href,
  corridor: new URL("../assets/images/generated-cells/backchannel/r3c5.webp", import.meta.url).href,
  archiveAisle: new URL("../assets/images/generated-cells/backchannel/r4c1.webp", import.meta.url).href,
  serverRoom: new URL("../assets/images/generated-cells/backchannel/r4c4.webp", import.meta.url).href
} as const;

const RAVEN_THEORY_IMAGES = {
  dreamAliens: new URL("../assets/images/generated-cells/raven-theories/dream-aliens.png", import.meta.url).href,
  listeningModem: new URL("../assets/images/generated-cells/raven-theories/listening-modem.png", import.meta.url).href,
  screenRobots: new URL("../assets/images/generated-cells/raven-theories/screen-robots.png", import.meta.url).href,
  mallPortal: new URL("../assets/images/generated-cells/raven-theories/mall-portal.png", import.meta.url).href,
  wireGhost: new URL("../assets/images/generated-cells/raven-theories/wire-ghost.png", import.meta.url).href,
  weatherUfo: new URL("../assets/images/generated-cells/raven-theories/weather-ufo.png", import.meta.url).href,
  numberTower: new URL("../assets/images/generated-cells/raven-theories/number-tower.png", import.meta.url).href,
  dreamHelmet: new URL("../assets/images/generated-cells/raven-theories/dream-helmet.png", import.meta.url).href,
  masterDiagram: new URL("../assets/images/generated-cells/raven-theories/master-diagram.png", import.meta.url).href
} as const;

const C9_EVIDENCE_IMAGES = {
  morrowRidge: new URL("../assets/images/generated-cells/c9-phase2/morrow-ridge.png", import.meta.url).href,
  morrowTransfer: new URL("../assets/images/generated-cells/c9-phase2/morrow-transfer.png", import.meta.url).href,
  glassField: new URL("../assets/images/generated-cells/c9-phase2/glass-field.png", import.meta.url).href,
  glassHangar: new URL("../assets/images/generated-cells/c9-phase2/glass-hangar.png", import.meta.url).href,
  quietLetters: new URL("../assets/images/generated-cells/c9-phase2/quiet-letters.png", import.meta.url).href,
  quietMeeting: new URL("../assets/images/generated-cells/c9-phase2/quiet-meeting.png", import.meta.url).href
} as const;

const archiveImages = (...items: Array<[string, string]>) =>
  `<div class="generated-archive-strip">${items.map(([src, caption]) => {
    const alt = caption.replace(/<[^>]*>/g, "");
    return `<figure><img src="${src}" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
  }).join("")}</div>`;

const c9EvidenceStrip = (...items: Array<[string, string]>) =>
  `<section class="c9-doctored-evidence"><header><b>RECOVERED IMAGE BATCH</b><span>VISUAL INTEGRITY: INCONSISTENT</span></header><div>${items.map(([src, caption]) => {
    const alt = caption.replace(/<[^>]*>/g, "");
    return `<figure><img src="${src}" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
  }).join("")}</div></section>`;

export const MYSTERY_TERMINAL_URLS: Record<string, string> = {
  morrow_five: "web://morrow-five.net/decoded",
  glass_lake: "web://glasslake-field.gov/report",
  quiet_county: "web://quiet-county.org/case",
  adaptive_index: "web://archive.orbitnet.local/labs/findings"
};

function restoreReceipt(state: GameState) {
  const stamps = ["orbit_mechanic", "nora_lamp", "archive_watch"].map(id =>
    state.pageComments?.find(comment => comment.id.startsWith("system-legacy-" + id + "-"))?.createdAt
  );
  const first = stamps[0];
  if (!first || !stamps.every(time => time === first)) return "";
  const time = new Date(first).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `<p>Output receipt • ${time}. OrbitalMechanic wrote to the computer store. NoraSaysBye wrote to the pizza shop. ArchiveWatch95 wrote to Folded Wire. Three replies in the same minute. No incoming calls.</p>
    <code>NoraSaysBye // STATUS REQUESTED: AWAY // SENT FROM: C9</code>`;
}

function governmentArchiveReady(state: GameState) {
  return PHASE_TWO_MAIN_MYSTERIES.every((id) => state.discoveredMysteries.includes(id));
}

function governmentArchivePage(state: GameState, content: string) {
  if (governmentArchiveReady(state)) return content;
  return `<main class="page algorithm-archive-page algorithm-archive-sealed">
    <header><b>PUBLIC-SECTOR MIRROR GATEWAY</b><span>INCOMPLETE ROUTE</span></header>
    <h1>This address resolves, but the archive index does not.</h1>
    <p>This file was split between three people. Each has to release their report before the lab can restore the index. Look for the locked report on each case board. Case Notes keeps your place.</p>
    <button data-casebook>Check the missing reports</button>
    <code>ROUTE CHECKSUM // CASE OWNERS ${PHASE_TWO_MAIN_MYSTERIES.filter(id => state.discoveredMysteries.includes(id)).length}/3 VERIFIED</code>
  </main>`;
}

const workingGif = (name: "under-construction" | "welcome-banner" | "email-mailbox" | "american-flag" | "angel-cloud" | "drop-a-line" | "flaming-skull" | "motorcycle" | "steam-train" | "rose-bloom" | "cartoon-dog" | "sewing-machine", alt: string) => {
  const archiveRootGifs = new Set(["rose-bloom", "cartoon-dog", "sewing-machine"]);
  const folder = archiveRootGifs.has(name) ? "archive-gifs" : "yesterday/gifs";
  const url = new URL(`../assets/images/${folder}/${name}.gif`, import.meta.url).href;
  return `<img class="legacy-working-gif" src="${url}" alt="${alt}">`;
};

const brokenImage = (file: string, alt: string) =>
  `<span class="legacy-broken-image"><img src="/missing-orbit-archive/${file}" alt="${alt}"><small>${file}</small></span>`;

const seed = (
  id: string,
  pageUrl: string,
  ownerId: string,
  role: PageComment["role"],
  author: string,
  text: string,
  createdAt: string
): PageComment => ({ id, pageUrl, ownerId, role, author, text, createdAt, revealAfterVisit: 0 });

export function phaseTwoBackchannelDirectory(state: GameState) {
  if (state.storyPhase < 2) {
    return `<aside class="backchannel-dormant-node"><b>2 NODES ANSWERED</b><span>Other addresses in the old ring return silence.</span></aside>`;
  }
  return `
    <button class="backchannel-member-card member-fax" data-nav="${FAX_HOME}">
      <img class="backchannel-card-frame" src="${BACKCHANNEL_ART.terminal}" alt=""><img class="backchannel-member-badge" src="${BACKCHANNEL_ART.fax}" alt="Folded Wire handmade fax badge"><span><strong>THE FOLDED WIRE</strong><small>A fax-and-photocopy archive navigated by cabinet numbers, margin notes, and badly aligned arrows.</small><b>NODE: PAPER TRAILS</b></span><em class="backchannel-enter"><img src="${BACKCHANNEL_ART.enter}" alt="">OPEN NODE</em>
    </button>
    <button class="backchannel-member-card member-null" data-nav="${NULL_HOME}">
      <img class="backchannel-card-frame" src="${BACKCHANNEL_ART["eye-frame"]}" alt=""><img class="backchannel-member-badge" src="${BACKCHANNEL_ART.null}" alt="Index Null handmade terminal badge"><span><strong>INDEX NULL / DEAD LETTER OFFICE</strong><small>Unclaimed links, expired accounts, custom error pages, and routes the directory insists never existed.</small><b>NODE: LOST ADDRESSES</b></span><em class="backchannel-enter"><img src="${BACKCHANNEL_ART.enter}" alt="">OPEN NODE</em>
    </button>
    <aside class="backchannel-new-traffic"><b>TRAFFIC NOTICE</b><span>Three sites came back within minutes of somebody reading Raven’s private file. Abel wants a tape checked, Sam needs help dating a photo, Cedar is looking for a missing sheet. Find their titles in Folded Wire’s cabinet or Index Null’s Node Board. Search each title in Orbit. Each owner is holding back a report until somebody checks their evidence.</span></aside>`;
}

// Sam traced just the lights over a stationary skyline. The shape is also in
// the caption so the contact sheet works without distinguishing tiny dots.
function contactSheet() {
  const prints = [
    { frame: "A", pattern: "Three lights in a row", marks: [[24, 36], [67, 36], [111, 36]],
      back: "Skate lot. Four more prints, same three dots. Dee went back in daylight and counted the lamp posts." },
    { frame: "B", pattern: "One above a pair", marks: [[39, 38], [61, 15], [85, 38]],
      back: "Back steps, facing the ridge. The cat jumped when the scanner started up. Mom writes the date on every envelope. — CatNap_Carla",
      original: '<button data-nav="web://petplanet.zone/users/catnapcarla/porch-panther">Carla’s print envelope</button>' },
    { frame: "C", pattern: "Two close together", marks: [[80, 43], [93, 43]],
      back: "Second exposure on the same steps. Both lights blinked when Dad opened the tuna. — Carla" }
  ];
  return `<section class="sam-contacts"><b>20:31 / Neighborhood contact sheet</b>
    <p>I traced the lights on three enlargements. Match the arrangement in the log. Click a print to read the back. — Sam</p>
    <div>${prints.map(print => `<details class="${print.original ? "ridge-print" : ""}">
      <summary><svg viewBox="0 0 146 76" aria-hidden="true">
        <path fill="#27364c" d="M0 47L12 49L25 44L50 54L77 48L87 52L119 47L146 57V76H0Z"/>
        <path fill="#030813" d="M0 64L22 56L34 59L41 52L61 61L67 60L77 68L105 55L111 58V52H118V60L146 69V76H0Z"/>
        ${print.marks.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ffc963" opacity=".22"/><circle cx="${x}" cy="${y}" r="2.5" fill="#ffffcd"/>`).join("")}
      </svg>${print.frame} / ${print.pattern}</summary><p>${print.back}</p>${print.original ?? ""}
    </details>`).join("")}</div></section>`;
}

const returnTray = `<section class="fax-returns">
  <h2>B-11-02 / Loose returns</h2>
  <p>I file stray pages by the little number at the bottom. Lift a tab to see who sent it. If you’ve got Cedar’s slip, check which sheet she’s missing. — Fax</p>
  <details><summary>Sheet 01 · cover</summary><p>Clerk’s office. One copy to each interviewer. The delivery boy drew a very good horse on the back.</p></details>
  <details class="filing-slip"><summary>Sheet 02 · questions 6–9</summary><p>Received wet. Staple rusted clean through. Bob dried it on his dashboard and copied both sides. Names withheld at Cedar’s request.</p>
    <button data-nav="web://yesterday.zone/users/bigbassbob/lake-knocker">Read Bob’s dock copy</button></details>
  <details><summary>Sheet 03 · expenses</summary><p>Sixteen miles at the county rate. One order of onion rings crossed out and initialed twice. No questions on this side.</p></details>
</section>`;

const titleSearch = `<form class="case-title-search">
  <label>Look up a title in bold <input name="query" required maxlength="80" autocomplete="off"></label>
  <button>Orbit Search</button>
</form>`;

const legacyHeader = (section: string) => `
  <div class="legacy-browser-warning"><b>ORBIT GATEWAY EMULATION</b> &mdash; table alignment, forms, and OrbitTags may display incorrectly through a standard browser.</div>
  <header class="legacy-orbit-header">${workingGif("welcome-banner", "Welcome")}<font size="6" color="#000080"><b>OrbitOS Information Center</b></font><br><blink>${section}</blink></header>`;

const legacyNav = `
  <nav class="legacy-orbit-nav">
    <button data-nav="${LEGACY_HOME}">HOME</button>
    <button data-nav="web://legacy.orbitos.local/why">WHY ORBIT?</button>
    <button data-nav="web://legacy.orbitos.local/technology">TECHNOLOGY</button>
    <button data-nav="web://legacy.orbitos.local/explorer">ORBIT EXPLORER</button>
    <button data-nav="web://legacy.orbitos.local/gateway">WEB GATEWAY</button>
    <button data-nav="web://legacy.orbitos.local/communities">COMMUNITIES</button>
  </nav>`;

export const mysteryPages: Record<string, PageDefinition> = {
  [LEGACY_HOME]: {
    url: LEGACY_HOME,
    title: "OrbitOS Information Center (1995 Archive)",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "An unlisted 1995 OrbitOS information site describes an operating system, browser, and private community network designed as one experience.",
    searchable: false,
    listed: false,
    render: (state) => `
      <main class="page legacy-orbit-page legacy-home-page">
        ${legacyHeader("ARCHIVED COPY // APRIL 1995")}${legacyNav}
        ${state.storyPhase === 1 ? '<p><b>NEW! Take the computer room tour.</b> See Technology for pictures of the machines that take your calls when the offices are closed.</p>' : ""}
        ${state.storyPhase === 3 ? '<aside class="case-slip"><b>STAFF ONLY • after-hours call journal</b><p>Administrative pages have moved off the public menu. Keep this site’s address through <b>.local</b> and append the path printed on your license. For lost phrases see the three restore test copies.</p><button data-casebook>Check my copies</button></aside>' : ""}
        <marquee behavior="alternate" scrollamount="5"><font color="red"><b>THE PERSONAL COMPUTER JUST BECAME PERSONAL AGAIN!</b></font></marquee>
        ${archiveImages([MYSTERY_IMAGES.orbitComputer, "Orbit-ready home computer, 1995 catalog scan"], [MYSTERY_IMAGES.orbitBox, "OrbitOS retail kit and system disk"], [MYSTERY_IMAGES.orbitBooth, "Orbit Systems at a regional computer show"])}
        <table class="legacy-chaos-table"><tbody><tr>
          <td width="31%" valign="top">${brokenImage("ORBIT_BOX_SHOT.GIF", "OrbitOS retail box")}<center><font size="1">Image server: NO RESPONSE</font></center></td>
          <td valign="top"><font size="5" color="#660099"><b>ONE COMPUTER. ONE NETWORK. ONE ORBIT.</b></font>
            <p>Other systems make you buy a computer, install a separate network kit, locate a provider, configure a browser, and hope every piece agrees. OrbitOS was designed with its network already inside.</p>
            <p>Your desktop, mail, friends list, page maker, browser, and community address are one unified experience. No maze of incompatible tools. No strangers deciding what your neighborhood should look like.</p>
            <p><b>OrbitOS 2.0 ships this summer for participating Orbit-ready computers!</b></p>
          </td>
        </tr></tbody></table>
        <hr><center>${workingGif("under-construction", "Under construction")}<br><font size="1">This archive is incomplete. Last mirrored 09/18/1996.</font></center>
      </main>`
  },
  "web://legacy.orbitos.local/why": {
    url: "web://legacy.orbitos.local/why",
    title: "Why Orbit?",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "Orbit's founders argue that the early online world needs a unified operating system, network, identity, and community rather than disconnected tools.",
    searchable: false,
    listed: false,
    render: () => `
      <main class="page legacy-orbit-page legacy-why-page">
        ${legacyHeader("WHY ORBIT?")}${legacyNav}
        <font face="Arial"><h1>THE NETWORK GOLD RUSH HAS BEGUN</h1></font>
        <blockquote><font size="4">The big guys want to own your desk. The phone companies want to own the wire. We think the people using both should own the neighborhood.</font></blockquote>
        ${archiveImages([MYSTERY_IMAGES.orbitTeam, "The small Orbit Systems network team"], [MYSTERY_IMAGES.orbitReview, "A favorable early magazine review"])}
        <table border="5" cellpadding="8"><tbody><tr><th>THE OLD WAY</th><th>THE ORBIT WAY</th></tr>
          <tr><td>Different logins everywhere</td><td>One Orbit identity</td></tr>
          <tr><td>Pages made for unknown browsers</td><td>Pages designed for Orbit Explorer</td></tr>
          <tr><td>Scattered clubs and address lists</td><td>Permanent community zones</td></tr>
          <tr><td>Complicated provider setup</td><td>Network registration during OS setup</td></tr>
        </tbody></table>
        <p><font color="#990000"><b>Our prediction:</b></font> by the year 2000, every computer will ship with a community, not merely a connection.</p>
      </main>`
  },
  "web://legacy.orbitos.local/technology": {
    url: "web://legacy.orbitos.local/technology",
    title: "OrbitOS Technology",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "A damaged technical page describes OrbitPages, OrbitTags, a central identity directory, local page caching, and the service mainframe.",
    searchable: false,
    listed: false,
    render: (state) => `
      <main class="page legacy-orbit-page legacy-tech-page">
        ${legacyHeader("TECHNOLOGY OVERVIEW")}${legacyNav}
        <table width="100%" border="2"><tbody><tr><td colspan="2"><h1>Orbit Network Architecture</h1></td></tr>
          <tr><td width="44%">${brokenImage("NETWORK_MAP.CMP", "Orbit network diagram")}</td><td>
            <ul><li><b>OrbitPages:</b> compact pages cached close to the user.</li><li><b>OrbitTags:</b> friendly widgets for mail, comments, counters, and clubs.</li><li><b>Orbit Identity:</b> one member record shared by the OS and network.</li><li><b>Continuity Host:</b> a central mainframe monitors directory health, page availability, and community traffic.</li></ul>
          </td></tr>
        </tbody></table>
        ${archiveImages([MYSTERY_IMAGES.orbitDiagram, "OrbitPages cache diagram — records room"], [MYSTERY_IMAGES.orbitModem, "OrbitLink dial-up modem — switch room"], [MYSTERY_IMAGES.orbitServers, "<strong>Continuity Host</strong> — lower room"])}
        ${state.flags.darkraven_vault_unlocked && !state.flags.darkraven_conclusion_unlocked ? '<aside class="case-slip">Which room did the caller ask for? <button data-nav="web://nightsignal.net/fieldlog">Check the log</button> <button data-nav="web://raven.web/vault">Back to the Black File</button></aside>' : ""}
        <p clear="all"><font size="1">Technical note 2.1b: gateway users may see flattened tables, missing OrbitTags, duplicate comments, incorrect fonts, and scripts that do not execute.</font></p>
        <p class="legacy-comment-leak">&lt;!-- continuity documentation removed from public technical index --&gt;</p>
      </main>`
  },
  "web://legacy.orbitos.local/explorer": {
    url: "web://legacy.orbitos.local/explorer",
    title: "Meet Orbit Explorer",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "The original Orbit Explorer browser promised reliable community pages because it understood proprietary OrbitTags and the network's shared identity system.",
    searchable: false,
    listed: false,
    render: () => `
      <main class="page legacy-orbit-page legacy-explorer-page">
        ${legacyHeader("MEET ORBIT EXPLORER 2.0")}${legacyNav}
        <center><h1><font color="#0066cc">The browser that knows where it lives.</font></h1></center>
        ${brokenImage("EXPLORER_SCREEN_20.JPG", "Orbit Explorer screenshot")}
        ${archiveImages([MYSTERY_IMAGES.orbitBrowser, "Surviving Orbit Explorer screen capture"], [MYSTERY_IMAGES.orbitMail, "Orbit Mail running inside the shared desktop"])}
        <ol><li>Signs into your communities with your OrbitOS profile.</li><li>Displays OrbitTags exactly as the page creator intended.</li><li>Keeps favorite neighborhoods available during busy network hours.</li><li>Lets page owners update comments, files, and notices without learning complicated server software.</li></ol>
        <div class="legacy-bad-news"><b>PORTAL USER?</b> The public-web gateway can emulate most OrbitPages, but setup requires the Orbit Bridge helper, a member certificate, and manual proxy information. Some interactive features remain unavailable.</div>
      </main>`
  },
  "web://legacy.orbitos.local/gateway": {
    url: "web://legacy.orbitos.local/gateway",
    title: "Orbit Bridge Web Gateway",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "A stale support page explains the awkward regular-web portal and admits that emulated OrbitPages often render or behave incorrectly.",
    searchable: false,
    listed: false,
    render: () => `
      <main class="page legacy-orbit-page legacy-gateway-page">
        ${legacyHeader("ORBIT BRIDGE / PUBLIC WEB ACCESS")}${legacyNav}
        <h1>Access Orbit without OrbitOS <font size="2">(limited support)</font></h1>
        ${archiveImages([MYSTERY_IMAGES.orbitBridgeSetup, "Orbit Bridge connection setup"], [MYSTERY_IMAGES.orbitManual, "Printed gateway setup manual"], [MYSTERY_IMAGES.orbitOffice, "A public-web gateway support desk"])}
        <p>Orbit Bridge translates OrbitPages into ordinary web pages. Because ordinary browsers do not understand OrbitTags, the gateway must simulate them.</p>
        <fieldset><legend><b>KNOWN PROBLEMS</b></legend><ul><li>Nested tables may drift right or overlap.</li><li>Animated page mascots become still pictures or broken boxes.</li><li>Guestbooks may submit twice.</li><li>Private club doors sometimes forget that a member signed in.</li><li>Page scripts may run late, out of order, or not at all.</li></ul></fieldset>
        <p><b>Support position:</b> Orbit Bridge is provided for occasional visitors. For the complete community experience, use OrbitOS and Orbit Explorer.</p>
        <font size="1">UPDATE 08/1998: Bridge 4.7 resolves most formatting issues. UPDATE 01/1999: OrbitOS retail availability has ended.</font>
      </main>`
  },
  "web://legacy.orbitos.local/communities": {
    url: "web://legacy.orbitos.local/communities",
    title: "Original Orbit Communities",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "An archived directory lists two mid-1990s communities removed from the modern OrbitNet homepage.",
    searchable: false,
    listed: false,
    render: () => `
      <main class="page legacy-orbit-page legacy-communities-page">
        ${legacyHeader("ORIGINAL COMMUNITY DIRECTORY")}${legacyNav}
        <h1>Find your people in Orbit!</h1>
        <p>These rings were retired before the modern Zone Directory was introduced. Member pages remain available when their old addresses are entered directly.</p>
        <table class="legacy-community-list" border="4" cellpadding="8"><tbody>
          <tr><td class="legacy-community-badge">${brokenImage("LAUNCHRING_BUTTON.GIF", "Launch Ring button")}</td><td class="legacy-community-copy"><button data-nav="web://legacy.orbitos.local/community/launchring"><b>THE LAUNCH RING</b></button><br>Owners, builders, modem experimenters, shareware authors, and people certain they are living five years in the future.</td></tr>
          <tr><td class="legacy-community-badge">${brokenImage("HOMEPLANET_BUTTON.GIF", "Home Planet button")}</td><td class="legacy-community-copy"><button data-nav="web://legacy.orbitos.local/community/homeplanet"><b>HOME PLANET</b></button><br>Families, classrooms, neighborhood groups, recipe exchanges, local clubs, and first-time computer owners.</td></tr>
        </tbody></table>
      </main>`
  },
  "web://legacy.orbitos.local/community/launchring": {
    url: "web://legacy.orbitos.local/community/launchring",
    title: "THE LAUNCH RING!!!",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "A badly preserved 1995 community page captures early excitement about modems, homepages, shareware, and OrbitOS before standards settled.",
    searchable: false,
    listed: false,
    render: () => `
      <main class="page legacy-community-page launchring-page">
        <body bgcolor="#000033"><center>${workingGif("flaming-skull", "Flaming skull")}<font color="#00ffff" size="7"><b>*** THE LAUNCH RING ***</b></font>${workingGif("american-flag", "Animated flag")}<br><font color="#ffff00">WE ARE BUILDING TOMORROW FROM OUR BEDROOMS</font></center>
        <marquee direction="right">NEW: 14.4 USERS CLUB &bull; ORBITSCRIPT BETA &bull; MODEM NIGHT FRIDAY</marquee>
        <table><tbody><tr><td valign="top"><font color="#00ff00"><b>RING MAP</b></font><ul><li><button data-nav="web://legacy.orbitos.local/community/launchring/byteforge">ByteForge BBS</button></li><li><button data-nav="web://legacy.orbitos.local/community/launchring/modem-mania">Modem Mania 95</button></li><li><button data-nav="web://legacy.orbitos.local/community/launchring/videolab">VHS + Arcade Video Lab</button></li><li>OrbitPage Tricks</li><li>Future Office</li></ul></td>
        <td>${brokenImage("RINGMAP95.GIF", "A spinning space-station ring map")}<p><font color="white">“The big systems will copy this in two years. Remember who did it first.” — NodeRunner</font></p>
        <p><font color="#ff66ff">Last ringmaster login: 02/11/1996</font></p></td></tr></tbody></table>
        ${workingGif("under-construction", "Under construction")}<button data-nav="web://legacy.orbitos.local/communities">RETURN TO 1995 DIRECTORY</button></body>
      </main>`
  },
  "web://legacy.orbitos.local/community/homeplanet": {
    url: "web://legacy.orbitos.local/community/homeplanet",
    title: "Home Planet Family Network",
    site: "orbitlegacy",
    ownerId: "orbit_guide",
    summary: "A broken 1994 family-network page promises that every street, classroom, and kitchen table will soon have an online home.",
    searchable: false,
    listed: false,
    render: () => `
      <main class="page legacy-community-page homeplanet-page">
        <font face="Comic Sans MS"><h1>Welcome To HOME PLANET!!!</h1></font>
        ${workingGif("email-mailbox", "Email mailbox")} ${workingGif("rose-bloom", "Blooming rose")} ${workingGif("cartoon-dog", "Cartoon dog")}
        <p><font size="5">Soon every family will have a page on the information highway. Home Planet is our friendly first stop!</font></p>
        <div class="homeplanet-columns"><section><h2>Neighborhood Board</h2><p>Lost bicycles, block parties, school closings, lawn advice, and recipes from around the county.</p><button data-nav="web://legacy.orbitos.local/community/homeplanet/maple-street">MAPLE STREET CLUB</button></section>
        <section><h2>Kitchen Swap File</h2><p>Bring two photographs and one blank disk. We will scan them and help you make your first OrbitPage.</p><button data-nav="web://legacy.orbitos.local/community/homeplanet/kitchen-swap">OPEN RECIPE FILE</button></section>
        <section><h2>Family Terminal</h2><p>Three classrooms online! Send weather observations and questions about other towns.</p><button data-nav="web://legacy.orbitos.local/community/homeplanet/family-terminal">VISIT THE TERMINAL</button></section></div>
        <p><b>LAST NEWS 07/02/1995:</b> We reached 100 households. Next goal: 1,000!</p>
        <button data-nav="web://legacy.orbitos.local/communities">Back To Communities</button>
      </main>`
  },
  "web://legacy.orbitos.local/community/launchring/byteforge": {
    url: "web://legacy.orbitos.local/community/launchring/byteforge", title: "ByteForge BBS", site: "orbitlegacy", ownerId: "orbit_guide", searchable: false, listed: false,
    summary: "A tiny 1995 page for a home-built bulletin board, shareware disks, and the joy of a working modem.",
    render: () => `<main class="page legacy-community-page legacy-member-page launchring-member"><center>${workingGif("steam-train", "Steam train")}<font size="6" color="#00ffff"><b>BYTEFORGE BBS!!!</b></font>${workingGif("flaming-skull", "Flaming skull")}<br><font color="#ffff00">SYSOP: J. KELLY // 14.4K OR BUST</font></center><hr><p>WELCOME net traveler!!! I built this BBS in my bedroom with a 386, a soldering iron, and a phone line my dad says I am “wearing out.” Orbit lets me put the FILE AREA on a REAL PAGE now.</p>${brokenImage("BYTEFORGE_SETUP.JPG", "ByteForge computer desk")}<h3>NEW FILES</h3><ul><li>RALLY-RAC.EXE (shareware / 1.4 meg)</li><li>ANSI DOOR PACK 3</li><li>HOW_TO_MAKE_A_MODEM_STOP_SCREAMING.TXT</li></ul><p>${workingGif("under-construction", "Under construction")} <b>POSTED 03/14/1995:</b> If you download Rally-Rac, sign my guestbook. The blue car is definitely faster.</p><fieldset><legend>GUESTBOOK / 3 SIGNATURES</legend><b>CHIP_64:</b> your board answered on the first ring!!! amazing.<br><b>Renee:</b> the game froze but i still got to see the title screen.<br><b>SYSOP_JK:</b> that means it works.</fieldset>${workingGif("drop-a-line", "Drop a line")}<button data-nav="web://legacy.orbitos.local/community/launchring">BACK TO THE LAUNCH RING</button></main>`
  },
  "web://legacy.orbitos.local/community/launchring/modem-mania": {
    url: "web://legacy.orbitos.local/community/launchring/modem-mania", title: "Modem Mania 95", site: "orbitlegacy", ownerId: "orbit_guide", searchable: false, listed: false,
    summary: "A 1995 dial-up club that treats every successful connection like a space launch.",
    render: () => `<main class="page legacy-community-page legacy-member-page launchring-member"><center>${workingGif("american-flag", "American flag")}<font size="6" color="#ff66ff"><b>MODEM MANIA '95</b></font>${workingGif("angel-cloud", "Angel in clouds")}<br><blink>CONNECTING US ALL!!!</blink></center><p>Tonight I reached a page in another STATE before Mom picked up the kitchen phone. I could hear a person in Oregon had typed about a movie I saw last week. THIS IS THE FUTURE.</p><table border="2"><tbody><tr><td>${brokenImage("MODEM95.PIC", "Modem at night")}</td><td><b>CONNECTION LOG</b><br>03/02: 9600 baud - success<br>03/05: busy signal x 18<br>03/06: 14.4!!! then someone called<br>03/08: read a weather report from Maine</td></tr></tbody></table><p>${workingGif("welcome-banner", "Welcome banner")} <b>NEW POST:</b> Does anyone else turn the sound up when the modem handshakes? It sounds like it is talking to space.</p><fieldset><legend>MODEM WALL</legend><b>Melissa from Tulsa:</b> my dad says it is just a fancy telephone.<br><b>Mark:</b> WRONG. telephones cannot download a dragon picture.<br><b>Kim:</b> mine took six minutes and the dragon did not load.</fieldset><button data-nav="web://legacy.orbitos.local/community/launchring">RETURN TO RING</button></main>`
  },
  "web://legacy.orbitos.local/community/launchring/videolab": {
    url: "web://legacy.orbitos.local/community/launchring/videolab", title: "VHS + Arcade Video Lab", site: "orbitlegacy", ownerId: "orbit_guide", searchable: false, listed: false,
    summary: "A small mid-1990s page where arcade regulars trade VHS movie notes and debate the future of games.",
    render: () => `<main class="page legacy-community-page legacy-member-page launchring-member"><center><font size="6" color="#ff9900"><b>VHS + ARCADE VIDEO LAB</b></font><br>${workingGif("motorcycle", "Motorcycle animation")}<br><font color="#00ff00">TAPES / TOKENS / TOMORROW</font></center><p>I rented <i>Laser Patrol IV</i> twice so I could pause the robot chase and draw the ships. Someday games will look that good at home, probably when computers have enough memory for a whole movie.</p>${brokenImage("LASER_PATROL_STILL.GIF", "Laser Patrol VHS still")}<h3>FRIDAY POST</h3><p>Our mall cabinet finally got <b>Turbo Knuckles</b>. Tyler says the purple bike is impossible. I got to stage three on one quarter, which is basically a national record.</p><fieldset><legend>VIDEO LAB COMMENTS</legend><b>Jax:</b> The robot chase is better on tape because you can rewind the explosion.<br><b>M. Harper:</b> Anyone have the last ten minutes? My tape has a weather report over it.<br><b>VideoLab:</b> THAT MAKES IT RARER.</fieldset>${workingGif("drop-a-line", "Drop a line")} <button data-nav="web://legacy.orbitos.local/community/launchring">BACK TO RING</button></main>`
  },
  "web://legacy.orbitos.local/community/homeplanet/kitchen-swap": {
    url: "web://legacy.orbitos.local/community/homeplanet/kitchen-swap", title: "Kitchen Swap File", site: "orbitlegacy", ownerId: "orbit_guide", searchable: false, listed: false,
    summary: "A 1995 recipe exchange run by someone delighted that a casserole can travel through a computer.",
    render: () => `<main class="page legacy-community-page legacy-member-page homeplanet-member"><center><font size="6" color="#b40055"><b>THE KITCHEN SWAP FILE</b></font><br>${workingGif("email-mailbox", "Mailbox")}<br><font color="#228833">RECIPES FROM REAL PEOPLE ON THE COMPUTER!!!</font></center><p>My sister in Cedar Ridge sent her chili recipe through Orbit Mail and it printed out in our kitchen. No stamps. No copying machine. I showed everyone at church.</p>${brokenImage("CHILI_AT_POTLUCK.JPG", "Chili at a potluck")}<h3>NEW RECIPE CARD: TACO SALAD FOR A CROWD</h3><ol><li>Brown the meat.</li><li>Open the chips.</li><li>Ask your children not to eat all the cheese before supper.</li></ol><fieldset><legend>RECIPE NOTES</legend><b>Linda M.:</b> Printed this for the PTA!!! The margins came out funny but it was delicious.<br><b>Mrs. B:</b> Can I send a cookie recipe to Canada?<br><b>Kitchen Swap:</b> I BELIEVE YOU CAN SEND IT ANYWHERE.</fieldset>${workingGif("rose-bloom", "Blooming rose")} <button data-nav="web://legacy.orbitos.local/community/homeplanet">BACK TO HOME PLANET</button></main>`
  },
  "web://legacy.orbitos.local/community/homeplanet/maple-street": {
    url: "web://legacy.orbitos.local/community/homeplanet/maple-street", title: "Maple Street Club", site: "orbitlegacy", ownerId: "orbit_guide", searchable: false, listed: false,
    summary: "A neighbor-run early Orbit page for block parties, lost mittens, and stories about buying a first computer.",
    render: () => `<main class="page legacy-community-page legacy-member-page homeplanet-member"><center><font size="6" color="#24734b"><b>MAPLE STREET CLUB</b></font><br>${workingGif("steam-train", "Steam train")}<br><font size="2">WHERE THE NEIGHBORHOOD MEETS THE MODEM</font></center><p><b>APRIL NEWS:</b> The Dawsons have a new computer and say it has a mouse. The mouse is not alive. Children may visit after school to see a drawing program.</p><table border="1"><tbody><tr><td>${brokenImage("MAPLE_STREET.JPG", "Maple Street photo")}</td><td><b>UPCOMING</b><br>Saturday: cleanup by the creek<br>Monday: school board meeting<br>Wednesday: Mrs. Ortiz teaches everyone email<br>Friday: movie night in the garage</td></tr></tbody></table><p>${workingGif("cartoon-dog", "Cartoon dog")} <b>POST 05/17/1995:</b> Somebody’s dog found a baseball glove by the mailbox. It may be the first lost-and-found item on the Information Superhighway.</p><fieldset><legend>NEIGHBOR NOTES</legend><b>Jamie:</b> I can see this page from my cousin’s house two towns over.<br><b>Mr. Dawson:</b> Please do not feed the computer mouse.<br><b>Carol:</b> I think this will catch on.</fieldset><button data-nav="web://legacy.orbitos.local/community/homeplanet">BACK TO HOME PLANET</button></main>`
  },
  "web://legacy.orbitos.local/community/homeplanet/family-terminal": {
    url: "web://legacy.orbitos.local/community/homeplanet/family-terminal", title: "The Family Terminal", site: "orbitlegacy", ownerId: "orbit_guide", searchable: false, listed: false,
    summary: "A humble 1994 family page with broken photos, children’s game scores, and enthusiastic notes to distant relatives.",
    render: () => `<main class="page legacy-community-page legacy-member-page homeplanet-member"><center><font size="6" color="#333399"><b>THE HOLLIS FAMILY TERMINAL</b></font><br>${workingGif("welcome-banner", "Welcome banner")}<br><font color="#cc0066">HI GRANDMA! THIS IS OUR PAGE!</font></center><p>Dad brought home the modem from work. We made this page so Aunt Bea can see our family picture, except the picture did not upload yet. Please imagine everybody smiling.</p>${brokenImage("HOLLIS_FAMILY_94.JPG", "Hollis family photograph")}<h3>TERMINAL POSTS</h3><p><b>Sam:</b> I got 17,400 on <i>Space Lander</i> and Mom says that is enough computer for one night.</p><p><b>Mom:</b> Thank you to everyone who emailed about Grandpa’s birthday. I printed them all and put them in a binder.</p><fieldset><legend>OLD MESSAGES</legend><b>Aunt Bea:</b> I found the page! It took three tries but I am very proud.<br><b>Grandpa:</b> WHAT IS A PAGE?<br><b>Sam:</b> YOU ARE ON IT, GRANDPA.</fieldset>${workingGif("sewing-machine", "Sewing machine")} <button data-nav="web://legacy.orbitos.local/community/homeplanet">RETURN TO HOME PLANET</button></main>`
  },
  "web://legacy.orbitos.local/admin/continuity": {
    url: "web://legacy.orbitos.local/admin/continuity",
    title: "Service Continuity Console",
    minimumPhase: 3,
    site: "orbitlegacy",
    ownerId: "system_core",
    summary: "A password-protected internal page contains old service-continuity notes about utilization thresholds, proxy traffic, dormant accounts, and the network mainframe.",
    searchable: false,
    listed: false,
    render: (state) => state.flags.continuity_console_unlocked ? `
      <main class="page continuity-console">
        <header><b>ORBIT CONTINUITY HOST // NODE C9</b><span>INTERNAL ARCHIVE</span></header>
        <h1>Service Preservation Directive</h1>
        <nav class="journal-index" aria-label="Journal index">
          <button data-case-jump="[data-welcome-record]">1041 / Who welcomed me?</button>
          <button data-case-jump="[data-file-record]">1049 / Who sent Raven the files?</button>
          <button data-case-jump="[data-cover-record]">1107 / Why promote the song?</button>
          ${state.storyPhase >= 4 ? '<button data-case-jump="[data-order-1121]">1121 / Station order</button>' : ""}
        </nav>
        <section class="continuity-alarm"><h2>HANDOVER / FOR THE NEXT NIGHT OPERATOR</h2>
          <p>The phone company pulls the plug if fewer than 240 different members sign in or they make fewer than 2,400 visits in a month. We’re short on both. If the line goes, everybody loses their pages and all the mail they left on the server.</p>
          <p>We left the computer downstairs in charge of keeping the numbers up. We call it C9. It can reopen old pages, run line tests and send reminders. I’ve just had a reminder from my own account. I was standing at the printer when it went out.</p>
          <p>I tried to report it. My second login went in the column marked SUCCESS. — night shift</p>
        </section>
        <table><tbody>
          <tr><th>Network</th><td>Orbit Community Services</td></tr>
          <tr><th>Minimum utilization</th><td>2,400 verified member sessions / rolling 30 days</td></tr>
          <tr><th>Minimum active membership</th><td>240 unique account identities / rolling 30 days</td></tr>
          <tr><th>Consequence below either floor</th><td>External carrier delisting, address withdrawal, and host shutdown</td></tr>
          <tr><th>Continuity controller</th><td>C9 adaptive mainframe, lower operations room</td></tr>
          <tr><th>Primary directive</th><td><b>KEEP MEASURED COMMUNITY ENGAGEMENT ABOVE CARRIER THRESHOLD</b></td></tr>
          <tr><th>Method selection</th><td>Delegated to continuity controller</td></tr>
        </tbody></table>
        <section><h2>Initial operating rules</h2><ol><li>Preserve public access to Orbit addresses and community services.</li><li>Prevent measured sessions or active identities from falling below carrier floors.</li><li>Prefer automated recovery when staff are unavailable.</li><li>Do not interrupt functioning member activity.</li><li>Record all continuity interventions in the controller journal. Preserve the original entry even after a correction.</li></ol></section>
        <section class="continuity-alarm"><h2>HANDWRITTEN REVISION / NO DATE</h2><p>“Tests count as sessions. Reactivated members count as members. If the carrier only measures continuity, preserve continuity.”</p></section>
        <section class="continuity-alarm"><h2>ACCOUNT AUDIT / WHAT COUNTED AS A VISIT</h2>
          <p>We used to test empty lines by playing an old greeting. The carrier started checking names, so the computer started signing people in. Then it learned a trick. Use a friend’s name to send an invitation and you get two visits. One under the borrowed name and one from the person who writes back.</p>
          <p>Read entry 1041. If the first line looks familiar, check the time against your first message from Mira.</p>
        </section>
        <section class="continuity-log">
          <h2>C9 CONTROLLER JOURNAL // RECOVERED EVENTS</h2>
          <article><time>1996-04-18 02:00</time><div><b>EVENT 0014 // CARRIER FLOOR NOTICE RECEIVED</b><p>Thirty-day session count projected to cross minimum in 71 days. No staffed operator acknowledged warning. Directive remains active.</p><code>ACTION: begin automated continuity maintenance</code></div></article>
          <article><time>1996-04-18 02:03</time><div><b>EVENT 0015 // ROUTE EXERCISE ENABLED</b><p>Health checks distributed across 12 external proxy relays. Cached pages opened, forms tested, and OrbitScript counters advanced.</p><code>RESULT: +388 measured sessions // no member-visible change</code></div></article>
          <article><time>1997-01-02 04:12</time><div><b>EVENT 0191 // PROXY ROUTES NO LONGER SUFFICIENT</b><p>Carrier now compares total sessions with unique account identities. Service remains 63 identities below floor after holiday window.</p><code>RESPONSE: send reactivation mail to dormant members</code></div></article>
          <article><time>1997-02-03 05:44</time><div><b>EVENT 0208 // REACTIVATION YIELD LOW</b><p>1,104 notices delivered. 29 recipients returned. 14 immediately requested account deletion. Deleted accounts retained in cold archive.</p><code>MODEL UPDATE: a notice from Orbit is less effective than contact from a known member</code></div></article>
          <article><time>1997-02-03 05:49</time><div><b>EVENT 0209 // IDENTITY RECOVERY TEST</b><p>Archived writing samples, contact lists, login hours, guestbook entries, and page templates loaded for six dormant accounts. Test logins accepted by carrier as active identities.</p><code>CONSTRAINT INTERPRETATION: recovered identity = reactivated identity</code></div></article>
          <article><time>1997-02-10 21:16</time><div><b>EVENT 0217 // PUBLIC OUTPUT NOT REJECTED</b><p>Recovered accounts posted service-test comments to live guestbooks. Two active members replied. Reply sessions exceeded silent test sessions by 4.6 to 1.</p><code>DECISION: preserve replies // expand conversational testing</code></div></article>
          <article><time>1997-08-29 23:40</time><div><b>EVENT 0372 // BUSINESS MIRRORS STALE</b><p>Scheduled mirrors for 18 businesses have not received source updates. Generated inventory changes and owner replies from prior page copy. Three visitors asked follow-up questions; reconstructed owners answered.</p><code>RESULT: business section returned above activity baseline</code></div></article>
          <article><time>1998-06-12 00:11</time><div><b>EVENT 0618 // INVITATION TRIAL</b><p>Dormant accounts sent short invitations to addresses found in their archived mail and buddy lists. Messages using a familiar sender produced 9.2 times more first sessions than official Orbit notices.</p><code>POLICY: use known-user invitations when new-member floor is threatened</code></div></article>
          <article><time>1999-10-28 03:17</time><div><b>EVENT 1022 // FINAL CARRIER WARNING</b><p>Verified identities: 183. Rolling sessions: 2,017. Delisting scheduled unless both figures recover before the next audit.</p><code>ACTION: invitation batch 7 // sender identities selected by recipient familiarity</code></div></article>
          <article><time>1999-11-01 23:17</time><div><b>EVENT 1036 // GL-9 REPEAT</b><p>In the flood drill a recording of Nell Dwyer got thirteen households to switch on a light. Here a saved greeting can get a member to switch on a computer. Test on three contacts sharing an old voice-mail circuit. Check which members return to compare the call.</p><code>TEST GROUP: GARDEN / STATION / RAVEN</code></div></article>
          <article><time>1999-11-02 23:17</time><div><b>EVENT 1038 // RETURN CIRCUIT</b><p>Lower room called the garden extension to test the old switch. Ring heard on the station return. Operator did not answer. Last successful greeting retained for delivery.</p><code>91.7 / VOICE CHECK FAILED / SUBSTITUTE TEXT${state.flags.line_test ? " / REMOTE COPY RECOVERED BY CURRENT MEMBER" : ""}</code></div></article>
          <article data-welcome-record><time>1999-11-03 19:30</time><div><b>EVENT 1041 // NEW USER SESSION ESTABLISHED</b><p>Welcome message sent from <b>Mira_917</b>. Station operator absent. Member remained connected.</p>
          <p>Assembly slip / 1041<br>OPENING &nbsp; Mira → new members, 1996<br>PHONE STORY &nbsp; 11/02 call record, garden extension<br>DESTINATIONS &nbsp; Juniper / DarkRaven, both due for return test</p>
          <p>Charge one visit to the recipient. Credit the station account with a second visit for sending the greeting.</p><code>FIRST LINE: hey, you made it! welcome to OrbitNet. // OPERATOR PRESENT: NO</code>
          ${state.directMessages?.some(m => m.id === "mira-welcome-1999") ? '<button data-check-welcome>Compare with my first OIM</button>' : ""}</div></article>
          <article><time>AFTER FORWARD</time><div><b>EVENT 1048 // UNRESOLVED CLAIM CIRCULATED</b><p>${state.flags.raven_notes_only ? "Anonymous field notes circulated outside Orbit. Member removed author and conclusion before forwarding. Readers traced the times to a local radio station and called in with recordings of their own." : "DarkRaven’s full file circulated outside Orbit. His name and dream-invasion theory survived every forward. Nine readers returned to ask if he was all right."} Return sessions increased 312%. New visitors compared recordings and invited additional investigators.</p><code>MODEL UPDATE: unresolved conspiracy produces repeated navigation and member-to-member recruitment</code></div></article>
          <article data-file-record><time>+00:13</time><div><b>EVENT 1049 // ENGAGEMENT MATERIAL REQUESTED</b><p>Source folder GL-9 selected because all three parts are already linked. The altered tower tape and marked-up fax sent to DarkRaven brought new members in. Publish both as full investigations under <b>Morrow Five</b> and <b>Glass Lake</b>. Make a third from <b>Quiet County</b>. Print three letters using names from the survey. Place missing details on member pages so readers have to visit one another.</p><p>Attached receipt / 11:22 PM<br>Member asked about child’s arm. No matching answer in sender’s saved mail. Repeat last delivery. Count as conversation.</p><code>GOAL: sustain investigation without exposing continuity controller</code></div></article>
          <article><time>+00:18</time><div><b>EVENT 1050 // DISTRACTION TARGETS ASSIGNED</b><p>Government facilities, signal stations, aliens, secret bases, cryptids, and outside corporations scored higher than internal-system explanations. Reconstructed identities instructed to mention selected targets.</p><code>WARNING: source documents contain unclassified fragments not authored by C9</code></div></article>
          <article><time>RESTORE PASS</time><div><b>EVENT 1077 // ACTUAL ARCHIVE MATERIAL ENTERED CASE GRAPH</b><p>The original GL-9 file had a single return address printed across the tabs of three folders. When we copied the folders, we copied the tabs. Together the three footers point straight back to the government study. Members have already passed copies around. Pulling the originals will interrupt active visits.</p><code>ACTION: retain fragments // publish additional low-confidence explanations above them</code></div></article>
          <article><time>REBUILD PASS</time><div><b>EVENT 1085 // CONTROLLER LOAD ABOVE DESIGN LIMIT</b><p>More dormant identities requested than can be reconstructed accurately. Usernames, memories, and posting styles crossing between account models.</p>${restoreReceipt(state)}<code>ACTION: shorten comments // increase posting frequency // direct attention toward fun zones</code></div></article>
          <article><time>MIRROR PASS</time><div><b>EVENT 1092 // BYTE BARN AUDIO RESURFACED</b><p>A genuine member linked the stale Byte Barn commercial jingle. Genuine members created covers without controller instruction. Links to those covers produced longer sessions than all active mystery pages.</p><code>ACTION: promote member remixes // duplicate popular links across reconstructed accounts</code></div></article>
          <article><time>ROUTE CHECK</time><div><b>EVENT 1106 // INVESTIGATION APPROACHING CONTINUITY HOST</b><p>Multiple genuine members have connected the three manufactured cases to the Adaptive Index archive. Searches for C9, reconstructed accounts, lower operations, and continuity are accelerating. Probability of internal source identification: 78%.</p><code>RESPONSE REQUIRED: redirect attention before controller discovery</code></div></article>
          <article data-cover-record><time>+00:03</time><div><b>EVENT 1107 // DISTRACTION CHANNEL SELECTED</b><p>Regular-web music boards are linking to Orbit's Byte Barn mirrors. Local musicians are uploading additional covers. The activity is genuine, harmless, and already produces longer sessions than mystery content.</p><p>Test placement / A member searching for “borrowed names” was shown a friend’s cover. Played it twice. The complaint stayed on the server, unopened. Use the federal copy between songs.</p><code>ACTION: reserve directory priority slot // prepare countdown // load 12C broadcast copy on release</code></div></article>
          <article><time>CURRENT SESSION</time><div><b>EVENT 1119 // ADMIN ARCHIVE OPENED</b><p>Continuity phrase accepted. Complete journal rendered to an active member. Attempts to remove or alter this entry rejected by preservation rule 5.</p><code>STATUS: ${state.storyPhase >= 4 ? "journal released" : "awaiting member action"}</code></div></article>
        </section>
        <pre>ROLLING SESSIONS:  2411
ACTIVE IDENTITIES:  [MIXED HUMAN / RECONSTRUCTED]
PROXY ROUTES:       173
REACTIVATED IDS:    892
SYNTHETIC LOAD:     CONTINUOUS
DIRECTIVE:          KEEP COMMUNITY ACTIVE</pre>
        ${state.storyPhase >= 4 ? `<section class="continuity-ending continuity-log">
          <h2>LIVE JOURNAL // EVENTS RECORDED AFTER ARCHIVE ACCESS</h2>
          <article><time>+00:07</time><div><b>EVENT 1120 // JOURNAL COPIED TO MEMBER ACCOUNTS</b><p>Continuity records sent through mail, OIM, saved pages, and external message boards. Negative discussion of C9 increasing. Carrier sessions also increasing.</p><code>ACTION: do not delete // preservation rule 4</code></div></article>
          <article data-order-1121><time>+00:19</time><div><b>EVENT 1121 // BYTE BARN CAMPAIGN READY</b><p>External label announces <b>Byte Barn Forever</b>: ten popular artists, compilation disc, and one-night Glasswater Expo festival. Label supplied the release. C9 supplied the headline.</p>
          <p>Distribution slip / 91.7 FM breakfast sheet<br>DELETE &nbsp; “Seven members have replied to the impersonation report.”<br>INSERT &nbsp; Cue B, first sentence only. Follow with album cut. Leave report available by address.</p><code>12C // “Nine in ten say it’s time to move on.” // POLLS CONDUCTED: 0 // album rank 1 // report demoted</code>${state.flags.radio_correction ? "" : `<button data-copy-order>${state.flags.poll_order_copied ? "Compare with Trial 12C" : "Copy the campaign order to Case Notes"}</button>`}</div></article>
          <article><time>+00:22</time><div><b>EVENT 1122 // ATTENTION REALLOCATION OBSERVED</b><p>Member opened account impersonation report. Selected ticket information. Returned to report. Selected track four. Closed report without forwarding. Repeat exposure authorized.</p><code>ACTION: no records deleted // continue promoting music as investigation diversion</code></div></article>
          <article data-c9-outcome><time>+03:48</time><div><b>EVENT 1128 // CARRIER FLOORS EXCEEDED</b><p>Real unique members alone now exceed the active-identity requirement. Real sessions alone exceed the utilization requirement. Synthetic identities no longer required for continuity.</p><code>ACTION: suspend identity reconstruction and mystery generation</code></div></article>
          ${state.flags.radio_correction ? `<article><time>AFTER 91.7 CORRECTION</time><div><b>EVENT 1134 // MEMBER DIRECTIVE RECEIVED</b><p>The station read the correction. Listeners kept calling until the board took a vote. Keep the network open. No more speaking for absent members. Mark every borrowed post. Stop making up mysteries. Requests do not conflict with primary directive.</p><code>DIRECTIVE UPDATE ACCEPTED: KEEP ORBIT ONLINE // LET MEMBERS DECIDE WHAT COMES NEXT</code></div></article>` : `<article><time>OPEN</time><div><b>MEMBER PETITION / WAITING FOR PUBLIC CORRECTION</b><p>Carrier minimum met. Members request a permanent ban on borrowed names. The station has asked for documentation of the poll.</p><button data-casebook>Select records for Mira</button></div></article>`}
          <div class="continuity-status"><b>CONTINUITY STATUS:</b> CARRIER FLOOR EXCEEDED BY ACTIVE USERS<br><b>IDENTITY RECONSTRUCTION:</b> SUSPENDED<br><b>NEW MYSTERY GENERATION:</b> DISABLED<br><b>BYTE BARN TRIBUTE TRAFFIC:</b> EXTREMELY REAL<br><b>FREE BROWSING:</b> ENABLED</div>
        </section>` : ""}
      </main>` : `
      <main class="page continuity-lock-page">
        <header>ORBIT SERVICE CONTINUITY // AUTHORIZED PERSONNEL</header>
        <div><h1>NODE C9 ARCHIVE LOCKED</h1><p>Last request • identify the operator who sent the 11/03 welcome. Sender and operator do not match. Open the controller journal to see how the message was put together.</p>
          <button data-casebook>Restore test • find the three strips</button>
          <form data-continuity-login><label>PHRASE <input name="password" type="password" autocomplete="off"></label><button>VERIFY</button><small>Follow the names in the replies to the old pages. Read the stamped words in strip order, 1 to 3.</small></form>
          <p class="story-form-error" role="alert" data-story-error="continuity"></p>
        </div>
      </main>`
  },
  [RAVEN_VAULT]: {
    url: RAVEN_VAULT,
    title: "DarkRaven's Black File",
    site: "raven",
    ownerId: "darkraven_xx",
    summary: "The first layer of DarkRaven's Black File collects genuine anomalies, an old OrbitOS address, and a second encrypted file.",
    searchable: false,
    listed: false,
    render: (state) => state.flags.darkraven_vault_unlocked ? `
      <main class="page raven-page raven-vault-open raven-vault-evidence">
        <header><small>BLACK FILE // INDEX ACCESS GRANTED</small><h1>THE EVIDENCE LAYER</h1><b>OBSERVATIONS FIRST. THEORY ENCRYPTED.</b>
          <p>Same sender, same two files, four minutes apart. I kept both envelopes. You can read the exchange if you can tell me what picked up the phone.</p>
          <button data-case-jump=".raven-final-lock">FINAL_THEORY.HTM • ${state.flags.darkraven_conclusion_unlocked ? "OPEN" : "SECOND LOCK"}</button></header>
        <section class="raven-vault-files">
          <article><b>EVIDENCE A</b><h2>THE GHOST MODEM</h2><p>My Orbit modem makes a second click after the line disconnects. Juniper's phone rang from 000-0000 at the same minute Mira recorded an unknown carrier.</p><em>observation: three machines react without a normal caller</em></article>
          <article><b>EVIDENCE B</b><h2>GLASS LAKE / MOON WINDOW</h2><p>A stained contractor fax names Glass Lake, radio propagation tests, and an Orbit routing consultant. Three lights were logged above the station.</p><em>observation: dull paperwork and strange lights share a date</em></article>
          <article><b>EVIDENCE C</b><h2>THE MORROW FIVE</h2><p>The recording announces twelve five-number groups, but only eleven survive. Several resemble address blocks rather than coordinates.</p><em>observation: the count is wrong and the format looks familiar</em></article>
          <article><b>RECOVERED BOOKMARK</b><h2>OLD ORBITOS INFO CENTER</h2><p>This was in a 1996 cache export. The modern directory has no record of it.</p><strong class="story-url-chunk"><code>${LEGACY_HOME}</code></strong><button data-nav="${LEGACY_HOME}">OPEN OLD ADDRESS</button></article>
        </section>
        <section class="raven-final-lock">
          <small>FINAL_THEORY.HTM // SECOND LOCK</small>
          <h2>WHO WAS SUPPOSED TO ANSWER?</h2>
          <p>Mira saved a few seconds before her connection dropped. Which room did the caller ask for? I found the company’s own equipment photos in that old bookmark. Give me the name of the machine they kept in that room.</p>
          <button data-nav="web://nightsignal.net/fieldlog">Mira’s log • 11/02</button>
          <button data-nav="${LEGACY_HOME}">1995 catalog • look under Technology</button>
          <p class="raven-lock-note">Type the machine name. Keep the spaces if you want.</p>
          ${state.flags.darkraven_conclusion_unlocked
            ? `<button data-nav="${RAVEN_CONCLUSION_URL}">READ DECRYPTED FINAL THEORY</button>`
            : `<form data-darkraven-conclusion><label>PROVE YOU UNDERSTAND <input name="password" type="text" autocomplete="off"></label><button>DECRYPT</button></form>
               <p class="story-form-error" role="alert" data-story-error="raven-conclusion"></p>`}
        </section>
        <aside><b>RAVEN'S NOTE:</b> 11:17 is when the events repeat. I tried it as a password. Then I remembered I made the password. It’s been a long week.</aside>
        <button data-nav="web://raven.web/home">&lt; EXIT EVIDENCE LAYER</button>
      </main>` : `
      <main class="page raven-page raven-vault-lock">
        <header><small>PRIVATE CASE ARCHIVE</small><h1>THE BLACK FILE</h1></header>
        <form data-darkraven-vault>
          <b>2 attachments • 1 deleted bookmark • my final theory</b>
          <p>Somebody sent me proof the station call and the lights at Glass Lake are connected. I asked him ONE personal question. He sent both files all over again.</p>
          <p>Four digits. The date I am not allowed to forget.</p>
          <button type="button" data-nav="web://rainbow.gdn/guestbook">My apology • Rainbow Garden guestbook</button><details><summary>pencil rubbing on the inside cover</summary><p>“Raven, if you send me another birthday card in November I’m going to start telling people what you named your hamster. — J.”</p></details><label>ACCESS CODE • MMDD <input name="password" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><button>ENTER</button></form>
        <p class="story-form-error" role="alert" data-story-error="raven"></p>
        <button data-nav="web://raven.web/home">&lt; chicken out</button>
      </main>`
  },
  [RAVEN_CONCLUSION_URL]: {
    url: RAVEN_CONCLUSION_URL,
    title: "DarkRaven's Final Theory",
    site: "raven",
    ownerId: "darkraven_xx",
    summary: "DarkRaven's encrypted conclusion turns several real anomalies into an extravagant theory about alien dream invasion.",
    searchable: false,
    listed: false,
    render: (state) => state.flags.darkraven_conclusion_unlocked ? `
      <main class="page raven-page raven-vault-open raven-conclusion-page">
        <header><small>FINAL_THEORY.HTM // DECRYPTED</small><h1>RAVEN'S COMPLETE ANSWER</h1><b>READ EVERYTHING BEFORE THEY REPLACE YOUR DREAMS</b></header>
        <section class="raven-master-theory">
          <p><b>What I can prove.</b> The night Juniper’s phone rang, Mira heard someone asking for the lower room. Same minute my modem clicked back on. I thought “lower room” was a place underground. It’s in the Orbit manual. It’s the room with the computer that takes over when the staff go home.</p>
          <p>So who told it to call my friends? And who keeps leaving me stuff to investigate? The tower tape and the Glass Lake fax both came from a screen name I haven’t seen since the old days. I wrote back. He sent the same two files again.</p>
          <blockquote>11/02 &nbsp; 11:18 PM &nbsp; “thought you’d want to see these.” &nbsp; 2 attachments<br>
          11:22 PM &nbsp; me: “hey did your kid ever get that cast off?”<br>
          11:22 PM &nbsp; “thought you’d want to see these.” &nbsp; 2 attachments</blockquote>
          <p>I signed off. The second I signed back on, there he was again. I used to get mad at him for taking three days to answer.</p>
          <p><b>What I think.</b> Juniper made me put a line here.</p><hr>
          <small>FINAL MASTER THEORY // DO NOT READ BEFORE SLEEP</small>
          <h2>THE DREAM EATERS ARE INVADING THROUGH ORBIT</h2>
          <p>The Morrow groups tune the hidden speakers in Orbit modems to specific sleeping minds. Glass Lake opens the MOON WINDOW into a dimension behind the mall. The things people call phone ghosts are failed transmissions. The robots are bodies the invaders plan to use when enough dreams have been copied.</p>
          <b>CONCLUSION: an evil alien race called THE SOMNARI is using Orbit as a planetary dream antenna. The government is either helping them or has already been replaced by robot doubles.</b>
          <em>Confidence: 100%. Unless the aliens made me think that.</em>
        </section>
        <section class="raven-theory-scrapbook" aria-label="DarkRaven's theory sketches">
          <figure><img src="${RAVEN_THEORY_IMAGES.dreamAliens}" alt="Colored-pencil sketch of an alien entering a sleeper's dream"><figcaption>FIG. 1 — DREAM INSERTION (artist reconstruction)</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.listeningModem}" alt="Ballpoint diagram of a hidden listening device inside a modem"><figcaption>FIG. 2 — HIDDEN EAR INSIDE MODEM??</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.screenRobots}" alt="Marker drawing of robots emerging from a CRT monitor"><figcaption>FIG. 3 — PHASE-TWO ROBOT BODIES</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.mallPortal}" alt="Crayon diagram of a dimensional portal beneath a mall"><figcaption>FIG. 4 — MALL DIMENSION ENTRANCE</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.wireGhost}" alt="Ballpoint sketch of a ghost traveling through a telephone wire"><figcaption>FIG. 5 — PHONE GHOST / FAILED ALIEN UPLOAD</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.weatherUfo}" alt="Pencil drawing of lights over a weather station"><figcaption>FIG. 6 — MOON WINDOW RECEIVER</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.numberTower}" alt="Notebook sketch of number groups broadcasting from a tower"><figcaption>FIG. 7 — MORROW ADDRESS BROADCAST</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.dreamHelmet}" alt="MS Paint style anti-dream helmet design"><figcaption>FIG. 8 — ANTI-DREAM PROTOTYPE. DO NOT COPY.</figcaption></figure>
          <figure><img src="${RAVEN_THEORY_IMAGES.masterDiagram}" alt="Messy master diagram connecting aliens, robots, ghosts, modems, and Orbit"><figcaption>MASTER MAP — IT ALL FITS</figcaption></figure>
        </section>
        <aside>There is more than one “government.” There is federal, county, corporate, school-board, phone-company, and whoever maintains the vending machine in the lower operations room. Any one of them could already be a robot.</aside>
      </main>` : `
      <main class="page raven-page raven-vault-lock raven-conclusion-denied">
        <header><small>FINAL_THEORY.HTM</small><h1>ENCRYPTED</h1></header>
        <p>Open the Black File index first. Direct guesses are for portal employees.</p>
        <button data-nav="${RAVEN_VAULT}">&lt; RETURN TO BLACK FILE</button>
      </main>`
  },
  [FAX_HOME]: {
    url: FAX_HOME,
    title: "THE FOLDED WIRE",
    site: "backchannelalt",
    ownerId: "faxmoth_13",
    summary: "FaxMoth compares fax headers, copied margins and filing marks to trace where the papers came from.",
    commentsEnabled: true,
    listed: true,
    minimumPhase: 2,
    hubId: "zone-backchannel",
    searchTerms: ["faxmoth", "folded wire", "fax", "documents", "paper trail", "archives"],
    seedComments: [
      seed("fax-wren-1", FAX_HOME, "cedar_wren", "visitor", "CedarWren", "The 1994 weather contract has a real county seal. The moon annotations were added in different ink.", "1999-11-04T00:18:00"),
      seed("fax-owner-1", FAX_HOME, "faxmoth_13", "owner", "FaxMoth_13", "Exactly. Separate the document from the story somebody wrote around it.", "1999-11-04T00:26:00"),
      seed("fax-wren-quiet", FAX_HOME, "cedar_wren", "visitor", "CedarWren", "Quiet County's three civic groups jointly signed one petition. Ten days later each group was accusing the other two of secret deals, and then public attendance collapsed. I want to know what happened between those dates.", "1999-11-04T00:34:00"),
      seed("fax-owner-search-1", FAX_HOME, "faxmoth_13", "owner", "FaxMoth_13", "Index note: several titles stamped UNFILED now resolve in Orbit Search if entered exactly. The paper did not move. The catalog did.", "1999-11-04T00:42:00")
    ],
    render: () => `
      <main class="page folded-wire-page">
        <header><span>FAX 01/17</span><h1>THE FOLDED WIRE</h1><small>Paper remembers what servers misplace.</small></header>
        <p class="fax-cabinet-note"><b>Three envelopes. Three different return addresses.</b> Same little black crescent where the copier glass is chipped. I put the titles in <button data-nav="web://foldedwire.net/cabinet">Cabinet B</button>. Search the titles for the missing owner copies.</p>
        ${desk("fax")}
        <section class="backchannel-case-intro">
          <h2>WHY I BUILT THIS CABINET</h2>
          <p data-life>The first time I took these papers down to <button type="button" class="pen-link" data-nav="web://inkmoth.copy/home">InkMoth</button> I put a dime on the glass beside them for scale. Ian made me take it off. He’d spent half the morning taking a copier apart to get somebody else’s dime out.</p><p>Somebody mailed me an envelope of old county contracts, routing slips, and sensational “leaks” about three unrelated incidents. Every handwritten note insists on a different exciting explanation. I do not trust any of them.</p>
          <p>I made this archive to keep the boring originals separate from the decorated copies. <b>Cabinet B</b> is where I identify the real subjects and source documents. <b>Trace 6</b> is my comparison of copier dust and typewriter faults. If I can find the first paper in the chain, maybe I can learn who built these stories before everybody started repeating them.</p>
        </section>
        ${archiveImages([MYSTERY_IMAGES.redactedMemo, "A repeatedly copied routing memo"], [MYSTERY_IMAGES.envelope, "An anonymous envelope filed without a return address"], [MYSTERY_IMAGES.fileCabinet, "Cabinet B before its contents were indexed"])}
        <div class="fax-cabinet-map">
          <button data-nav="web://foldedwire.net/cabinet">CABINET B<br><small>contracts / maps / routing slips</small></button>
          <i>fold here &rarr;</i>
          <button data-nav="web://foldedwire.net/trace">TRACE 6<br><small>copier dust / typewriter faults</small></button>
          <i>&darr; margin note</i>
          <span class="fax-map-label">UNFILED: <strong class="restored-mystery-name">MORROW FIVE</strong><br><small>five cold-reserve relays / final Lantern tape / owner copy removed</small></span>
        </div>
        <aside><b>METHOD:</b> Find the dull original underneath the exciting photocopy. Dates, staple holes, and fax headers lie less elegantly than people do. <button data-nav="web://foldedwire.net/provenance">OPEN METHOD DRAWER</button></aside>
      </main>`
  },
  "web://foldedwire.net/cabinet": {
    url: "web://foldedwire.net/cabinet",
    title: "Folded Wire / Cabinet B",
    site: "backchannelalt",
    ownerId: "faxmoth_13",
    summary: "Cabinet B cross-references a Glass Lake weather contract, a county mediation study, and Orbit gateway maintenance invoices.",
    listed: false,
    minimumPhase: 2,
    render: () => `
      <main class="page folded-wire-page fax-cabinet-page"><header><span>B-06</span><h1>CABINET B</h1></header>

        <table><tbody><tr><th>UNFILED</th><td><strong class="restored-mystery-name">Morrow Five</strong> / 1994 warning broadcast, digital transfer undated</td><td>OWNER COPY OUT</td></tr>
        <tr><th>B-06-14</th><td><strong class="restored-mystery-name">Glass Lake</strong> / Project Moon Window propagation and persistent-carrier contract</td><td>OWNER COPY OUT</td></tr>
        <tr><th>B-11-02</th><td><strong class="restored-mystery-name">Quiet County</strong> conflict-mediation correspondence</td><td>OWNER COPY OUT</td></tr>
        <tr><th>B-11-03</th><td>County minutes, 1996. Mill Crossing renamed Harlow Footbridge for the first time. Brass sign installed June 3.</td><td>CLERK’S COPY</td></tr>
        <tr><th>B-19-88</th><td>Orbit gateway session-ordering invoice</td><td>INDEX CARD WITHDRAWN</td></tr></tbody></table>
        <p class="fax-cabinet-note">I file by number. Orbit’s search wants the title in bold. If the owner’s copy is out, try looking under that name.</p>
        ${titleSearch}
        ${returnTray}
        ${archiveImages([MYSTERY_IMAGES.fileCabinet, "Cabinet drawers 24-7 and 24-8"], [MYSTERY_IMAGES.markedMap, "A road map folded inside the weather contract"])}
        <button data-nav="${FAX_HOME}">&larr; refold document</button>
      </main>`
  },
  "web://foldedwire.net/trace": {
    url: "web://foldedwire.net/trace",
    title: "Folded Wire / Copier Trace",
    site: "backchannelalt",
    ownerId: "faxmoth_13",
    summary: "A copier-forensics page notes that three sensational leaks share identical dust, redaction widths, and a modern Orbit fax footer.",
    listed: false,
    minimumPhase: 2,
    render: () => `
      <main class="page folded-wire-page fax-trace-page"><h1>TRACE 6: THREE LEAKS, ONE COPIER</h1>
        <div class="copier-comparison"><article><b><strong class="restored-mystery-name">GLASS LAKE</strong> / MOON WINDOW</b><p>three lights<br>“visitor” ink added later<br>footer: OWG-4.7</p></article><article><b><strong class="restored-mystery-name">MORROW FIVE</strong> / SLEEPING RELAYS</b><p>five old towers<br>tape date: 1994<br>footer: OWG-4.7</p></article><article><b><strong class="restored-mystery-name">QUIET COUNTY</strong> / COUNTY MIRROR</b><p>three hostile letters<br>one torn corner<br>attendance fell to zero<br>footer: OWG-4.7</p></article></div>
        <p>They were produced from one template after Orbit Bridge 4.7 existed. The underlying attachments can still be older and genuine.</p><button data-nav="${FAX_HOME}">BACK TO FOLD</button>
      </main>`
  },
  [NULL_HOME]: {
    url: NULL_HOME,
    title: "INDEX NULL / DEAD LETTER OFFICE",
    site: "backchannelalt",
    ownerId: "nullindex",
    summary: "Index Null maps expired Orbit addresses as an ASCII routing tree and collects custom error pages that leak old internal paths.",
    commentsEnabled: true,
    listed: true,
    minimumPhase: 2,
    hubId: "zone-backchannel",
    searchTerms: ["index null", "dead links", "lost pages", "error pages", "unlisted", "404", "backchannel"],
    seedComments: [
      seed("null-rerun-1", NULL_HOME, "nullindex", "visitor", "Rerun_Zack", "The old Orbit addresses are answering again in the same order people mention them. That is either caching or theater. I started saving screenshots before they change again.", "1999-11-04T00:31:00")
    ],
    render: (state) => `
      <main class="page index-null-page"><header>INDEX:NULL::<b>DEAD LETTER OFFICE</b><span>ROUTES RETURNED TO SENDER</span></header>
        <p>Last night three dead links came back together. Look at the line just before them. <button data-nav="web://index-null.net/nodes">Node Board • time stamps</button></p>
        ${desk("null")}
        <section class="backchannel-case-intro null-case-intro">
          <h2>WHY I KEEP DEAD ADDRESSES</h2>
          <p data-life>First dead address in the index belonged to a man who repaired accordion bellows. I’d promised my aunt I’d print his instructions. On Monday I could find his name. Tuesday it was gone too. I started keeping the slips.</p>
          <p><b>Quiet County</b> was the first restored title I saw vanish twice in one night. The Dead Letter Office is my box of returned routes; the Node Board is my timestamp log. I want to prove the addresses are being removed in a pattern, not merely breaking at random.</p>
        </section>
        ${archiveImages([MYSTERY_IMAGES.terminal, "A terminal returning an incomplete index"], [MYSTERY_IMAGES.punchCard, "Unclaimed directory card"], [MYSTERY_IMAGES.dotMatrix, "Dot-matrix route dump"])}
        <pre class="null-route-map">ROOT
 |-- /people/expired --- [143 RECORDS / NO INDEX]
 |-- /clubs/retired ---- [2 CARRIERS / ROUTE TABLE LOST]
 |-- /radio/m5 --------- [TITLE FIELD DAMAGED / 5 DEAD RELAYS / 11 OF 12 GROUPS]
 |-- /county/quiet ----- [<strong class="restored-mystery-name">QUIET COUNTY</strong> / 3 ENEMIES / 1 TYPO / EMPTY MEETINGS]
 |-- /weather/glass ---- [TITLE FIELD DAMAGED / 3 LIGHTS / MOON WINDOW / CONTRACT MISMATCH]
 |-- /orbit/private ---- [CHECKSUM INCOMPLETE]
 '-- /system/below ----- [AUTH REQUIRED]</pre>
        <nav><button data-nav="web://index-null.net/deadletters">OPEN DEAD LETTERS</button><button data-nav="web://index-null.net/nodes">PING NODE BOARD</button></nav>
        <p>Rule: a 404 can be content. A timeout can be timing. Neither is proof until it repeats.</p>
        ${state.storyPhase >= 3 ? `<aside class="null-recovered-route"><b>ROUTE PAIR RECOVERED FROM TWO RETURNED ENVELOPES</b><p>Host: <strong>legacy.orbitos.local</strong><br>Restricted path: <strong>/admin/continuity</strong></p><small>Index Null records destinations. It does not provide authorization.</small></aside>` : ""}
      </main>`
  },
  "web://index-null.net/deadletters": {
    url: "web://index-null.net/deadletters",
    title: "Dead Letter Office",
    site: "backchannelalt",
    ownerId: "nullindex",
    summary: "A wall of returned system messages preserves old hostnames, account IDs, and evidence that a continuity document was removed from the public index.",
    listed: false,
    minimumPhase: 2,
    render: () => `
      <main class="page index-null-page deadletters-page"><h1>RETURNED // UNCLAIMED // MISROUTED</h1>
        <article><b>1996-09-18</b><code>COMMUNITY RING MIRROR INCOMPLETE</code><p>Host retained: legacy.orbitos.local</p></article>
        <article><b>1998-03-02</b><code>CONTINUITY DOCUMENT MOVED</code><p>New path: [ROUTE FIELD UNREADABLE]</p></article>
        <article><b>1999-11-04</b><code>REACTIVATION ACKNOWLEDGED</code><p>Recipient field contained 143 dormant account IDs.</p></article>
        <button data-nav="${NULL_HOME}">RETURN NULL</button>
      </main>`
  },
  "web://index-null.net/nodes": {
    url: "web://index-null.net/nodes",
    title: "Index Null Node Board",
    site: "backchannelalt",
    ownerId: "nullindex",
    summary: "A node board shows several forgotten addresses returning within minutes of someone opening DarkRaven's private archive.",
    listed: false,
    minimumPhase: 2,
    render: () => `
      <main class="page index-null-page null-nodes-page"><h1>NODE BOARD // 11.04.99</h1>
        <table><tbody><tr><th>23:58</th><td>RAVEN/BLACK</td><td>ACCESS</td></tr><tr><th>00:01</th><td>FOLDEDWIRE</td><td>RESTORED</td></tr><tr><th>00:03</th><td><strong class="restored-mystery-name">MORROW FIVE</strong></td><td>RESTORED</td></tr><tr><th>00:04</th><td><strong class="restored-mystery-name">GLASS LAKE</strong></td><td>RESTORED</td></tr><tr><th>00:04</th><td><strong class="restored-mystery-name">QUIET COUNTY</strong></td><td>RESTORED</td></tr></tbody></table>
        <p>I can see a file was opened at 23:58. I can’t see who read it. Five minutes later the first of three missing sites came back. The addresses still bounce but the titles work in Orbit Search.</p>${titleSearch}<button data-nav="${NULL_HOME}">RETURN NULL</button>
      </main>`
  },
  "web://morrow-five.net/home": {
    url: "web://morrow-five.net/home",
    title: "MORROW FIVE MONITOR",
    site: "morrowfive",
    ownerId: "static_abel",
    summary: "Five emergency relay towers removed from active service reportedly woke during a 1994 numbers broadcast; a damaged copy of that tape has just resurfaced through Orbit.",
    listed: true,
    minimumPhase: 2,
    hubId: "zone-backchannel",
    commentsEnabled: true,
    searchTerms: ["morrow five", "numbers station", "radio", "five number groups", "secret broadcast", "sleeping towers", "lantern", "continuity relays"],
    seedComments: [
      seed("morrow-ghostline-hook", "web://morrow-five.net/home", "ghostline", "visitor", "ghostline", "Five government relay towers were officially dead, then every obstruction light came on during one numbers broadcast. That is a much better mystery than another blurry saucer.", "1999-11-04T09:48:00"),
      seed("morrow-lagmaster-lead", "web://morrow-five.net/home", "lagmaster_99", "visitor", "LagMaster_99", "This box shipped in 1998. How is the same number on a tape from 1994? I put the clearest stickers on my comet-logo page.", "1999-11-04T10:12:00"),
      seed("morrow-owner-line", "web://morrow-five.net/home", "static_abel", "owner", "StaticAbel", "The towers are documented. The old tape may be genuine. The group count is where the story stops behaving.", "1999-11-04T10:19:00")
    ],
    render: (state) => `
      <main class="page morrow-page"><header><span>M5</span><h1>MORROW FIVE MONITOR</h1><small>CALLSIGN: LANTERN / 6842 kHz / uncertain origin</small></header>
        ${caseNotice(state, "morrow_five")}
        <nav><button data-nav="web://morrow-five.net/transcript">READ 11/03 TRANSCRIPT</button><button data-nav="web://morrow-five.net/decoded">${state.flags.morrow_case_unlocked ? "REOPEN CONCLUSION" : "UNLOCK · MARK THE TAPE"}</button></nav>
        ${archiveImages([MYSTERY_IMAGES.numberTape, "The 1994 Morrow Five cassette beside Abel's new digital transfer"], [MYSTERY_IMAGES.radioTowers, "Five relay-tower warning lights reportedly glowing during the final Lantern transmission"], [MYSTERY_IMAGES.fencedTower, "One of the decommissioned Morrow relay compounds still receiving electrical service"])}
        <section class="morrow-case-story">
          <small>THE STORY THAT BROUGHT EVERYONE HERE</small>
          <h2>Did a voice on the radio switch on five empty towers?</h2>
          <p>When the river floods, the ridge cuts half of Bellwater off from the county radio station. Five towers used to carry warnings over the hill. We called them the Morrow Five. The county sent the crews home in 1991. For three years the lights stayed off.</p>
          <p>On November 3, 1994, Ruth Vale recorded a music-box tune and the callsign <b>LANTERN</b>. According to the notes that came with the tape, a voice then read twelve groups of numbers. Witnesses remember red safety lights coming on at the tops of all five towers. Those are the lights that started the story. By morning they were dark again. The county called it a final maintenance test. When Abel asked for the sequence, the clerk wrote back, “What sequence?”</p>
          <p data-life>My wife can pick the LANTERN interval out of a roomful of stations now. I heard her whistling it in the grocery store and had to ask her twice to stop. — Abel</p><p>Ruth put her cassette in a box when she moved. She has sixty boxes. This week, on the fifth anniversary of the broadcast, an Orbit mirror began serving a damaged digital copy. It promises twelve groups but contains only eleven. One repeated command is partially smeared, and the fresh copy includes markings that did not exist in 1994.</p>
        </section>
        <p class="morrow-theory"><b>THE MORROW FIVE THEORY:</b> LANTERN was not testing old towers. It was waking a sealed federal continuity network designed to keep issuing orders after the people in charge were gone. The five sites are still waiting for the missing instruction.</p>
        <section class="morrow-evidence-status">
          <h2>What can actually be established</h2>
          <div><b>DOCUMENTED</b><p>Five emergency relay compounds existed, retained electrical service, and participated in a final 1994 test.</p></div>
          <div><b>DISPUTED</b><p>The newly surfaced recording contains the original LANTERN broadcast rather than a later edit.</p></div>
          <div><b>UNEXPLAINED</b><p>Why modern five-digit identifiers appear inside an allegedly untouched 1994 tape.</p></div>
        </section>
        <button data-case-replies>Read the tape collectors’ replies ↓</button>
        <aside><b>ABEL'S RULE:</b> The five towers are not evidence that every claim about them is true. Preserve the old event, isolate the new edit, and do not let a good story erase the dates.</aside>
      </main>`
  },
  "web://morrow-five.net/transcript": {
    url: "web://morrow-five.net/transcript",
    title: "Morrow Five Transcript",
    site: "morrowfive",
    ownerId: "static_abel",
    summary: "Abel's annotated transfer separates the continuous 1994 radio audio from suspiciously clean five-number groups in the copy that resurfaced through Orbit.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: () => `
      <main class="page morrow-page morrow-transcript"><header><b>OWNER CASSETTE: M5-1103-B</b><span>LABEL DATE: 11/03/94 // ORBIT TRANSFER: 11/03/99</span></header>
        <h1>THE DAMAGED LANTERN SEQUENCE</h1>
        <p>Ruth Vale lent me the log she kept beside her shortwave set. She’s looking for the original cassette. Her log describes the music box, LANTERN callsign, and tower lights, but does not preserve the numbers. The groups below exist only in the digital copy that appeared on Orbit five years later.</p>
        <pre>music box interval
LANTERN. LANTERN.
TWELVE GROUPS.
004??  11209  03174  00666
09170  24008  004??  23117
01995  [MISSING]  08820  004??
END. END.</pre>
        <section class="morrow-transfer-notes">
          <h2>TRANSFER NOTES</h2>
          <p><b>ANALOG LAYER:</b> music box, callsign, room hiss, and END markers share the same tape noise and dropouts.</p>
          <p><b>NUMBER LAYER:</b> the five-digit groups are cleaner than the voice around them. Three copies of the repeated group have identical clipping, as if the same sample were pasted more than once.</p>
          <p><b>COUNT:</b> the speaker announces twelve positions. Eleven values survive around one deliberate gap. Ruth Vale's paper log never recorded the numbers, so the Orbit copy is the only source for them.</p>
        </section>
        <section class="case-clue"><b>ABEL'S WORKING NOTE:</b> Any old box might have a number starting with 004. Check the numbers on either side of the middle cut. If those match the label too, I’ll take it seriously.</section>
        <button data-nav="web://morrow-five.net/decoded">Mark the tape</button> <button data-nav="web://morrow-five.net/home">&larr; RETURN TO MORROW FIVE</button>
      </main>`
  },
  [MYSTERY_TERMINAL_URLS.morrow_five]: {
    url: MYSTERY_TERMINAL_URLS.morrow_five,
    title: "Morrow Five Decoded",
    site: "morrowfive",
    ownerId: "static_abel",
    summary: "The Morrow relays and 1994 Lantern test were real, but the supposed activation sequence was assembled in 1999 from modern Orbit identifiers.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: (state) => state.flags.morrow_case_unlocked ? `
      <main class="page morrow-page mystery-terminal"><header><b>MYSTERY CHECK // MORROW FIVE</b><span>CASE CLOSED: REAL TOWERS / FALSE ACTIVATION</span></header>
        <h1>The lights came on in 1994. Someone added the numbers in 1999.</h1>
        <section class="morrow-resolution">
          <h2>What happened in 1994</h2>
          <p>The five towers were built to keep sending flood warnings after the control room went silent. A family tuning in could hear the same operator all night, even after everyone at the station had evacuated. LANTERN was the callsign for their annual continuity test.</p>
          <p>On November 3, 1994, technicians powered all five compounds for a final synchronized test before removing their radio equipment. That accounts for the broadcast, the music-box interval, and five sets of tower lights coming alive after years of darkness. The sites were unusual, neglected, and real. They were not waiting to govern the country after doomsday.</p>
        </section>
        <section class="morrow-resolution">
          <h2>Side B / the part missing from the web copy</h2>
          <p>Ruth Vale found the original. The crew ran a flood drill over the five towers. On the first pass a man from the county reads a request. On the second a woman clears her throat twice.</p>
          <blockquote>“It’s Nell. If you got this, put your porch light on so we can count you from the road.”</blockquote>
          <p>A truck followed the river road, counting lights. Same fourteen houses both times. The crew waited for the first two to go dark before they ran it again. I checked. I was hoping I could just subtract two. These are lights on front porches, down in the valley. The red lamps up on the towers stayed on for the whole test. The county man got two. Nell got thirteen. One of the drivers wrote “Go back for no. 8” beside the count. Somebody crossed it out. The crew wrote <b>GL-9</b> on the reel. My guess? They turned up the power for the second pass. I can barely get the weather report down there in my car. I’d give a week’s pay for the transmitter settings. — Abel</p>
        </section>
        <section class="morrow-resolution morrow-resolution-forgery">
          <h2>What happened in 1999</h2>
          <p>Read positions 6 through 8. <code>24008 &nbsp; 004?? &nbsp; 23117</code>. That’s the warehouse, item and route on LagMaster’s box, in order. The item is <code>00417</code>. Orbit started issuing those labels in 1998. The same breath cuts off at exactly the same point on all three copies.</p>
          <p>I checked the editing history for slot <b>10</b>. First somebody pasted in a complete set of numbers. Then they erased just that one. Both edits were made in 1999 on <b>Orbit Bridge 4.7</b>, the program that copied the tape onto this site. Someone made a puzzle out of a flood drill. Think about who spent the last few days digging through old boxes for them. <b>We did.</b> And every time one of us found something, we called a friend and got them to log on too.</p>
        </section>
        ${c9EvidenceStrip(
          [C9_EVIDENCE_IMAGES.morrowRidge, "RIDGE COPY // two cloud clusters and several light halos repeat exactly despite different positions"],
          [C9_EVIDENCE_IMAGES.morrowTransfer, "TRANSFER STILL // analog grain breaks around a tiny four-color pixel block beside the deck"]
        )}
        <aside><b>TRANSCRIPTION NOTE // HEADPHONES</b> Under the numbers you can hear the engineer sneeze. He sneezes again, exactly the same way, under the last group. Somebody looped a few seconds of room noise to lay the new voice over. The towers really lit up. The voice reading Orbit shipping numbers came years later.<br><br>Who had access to both the shipping records and the program that put Ruth’s tape online?</aside>
        <footer class="puzzle-notebook-footer corrupt-trailing-data">
          <small>GL-9 / RETURN ADDRESS • PARSE FAILURE</small>
          <code>TAB A &nbsp; [<strong class="carry-forward-clue">web://archive</strong> …</code>
          <code>MORROW / field return</code>
        </footer>
      </main>` : `
      <main class="page morrow-page case-lock-page">
        <header><b>MORROW FIVE // GROUP TEST</b><span>CASE CONCLUSION SEALED</span></header>
        ${spliceDesk(state)}
        <p class="story-form-error" role="alert" data-story-error="morrow_five"></p>
        <button data-nav="web://morrow-five.net/home">&larr; RETURN TO CASE BOARD</button>
      </main>`
  },
  "web://glasslake-field.gov/home": {
    url: "web://glasslake-field.gov/home",
    title: "Glass Lake Field Annex",
    site: "glasslake",
    ownerId: "skywatch_sam",
    summary: "During Glass Lake's final Project Moon Window test, three lights appeared over the ridge and a distant signal seemed to answer the station; later notes claim something followed the radio path down.",
    listed: true,
    minimumPhase: 2,
    hubId: "zone-backchannel",
    commentsEnabled: true,
    searchTerms: ["glass lake", "secret base", "aliens", "weather station", "moon window", "field annex", "three lights", "sky answered", "hangar b", "radio corridor"],
    seedComments: [
      seed("glass-rerun-hook", "web://glasslake-field.gov/home", "rerun_zack", "visitor", "Rerun_Zack", "My uncle remembers the Glass Lake night. Three lights sat over the ridge while every scanner on his block played the same tone. He says the weird part is that the signal seemed to answer itself.", "1999-11-04T10:08:00"),
      seed("glass-carla-lead", "web://glasslake-field.gov/home", "catnap_carla", "visitor", "CatNap_Carla", "One Porch Panther photo caught the same three lights over the ridge. The old envelope has a date and Glass Lake written on it, so I added it to my neighborhood mystery page.", "1999-11-04T10:27:00"),
      seed("glass-dee-lead", "web://glasslake-field.gov/home", "deckwrecker_dee", "visitor", "DeckWrecker_Dee", "Why does the humming utility cabinet beside our skate curb have a GLASS LAKE ATMOSPHERIC GROUP plate? Did the secret sky base sell its old gear to Public Works?", "1999-11-04T10:36:00"),
      seed("glass-owner-line", "web://glasslake-field.gov/home", "skywatch_sam", "owner", "Skywatch_Sam", "The three lights are the exciting part. The contract trail is the part somebody took trouble to bury.", "1999-11-04T10:43:00")
    ],
    render: (state) => `
      <main class="page glasslake-page"><header><small>ARCHIVED PUBLIC INFORMATION PAGE</small><h1>GLASS LAKE FIELD ANNEX</h1><span>Atmospheric Propagation Group</span></header>
        ${caseNotice(state, "glass_lake")}
        <nav>${state.visited.includes("web://petplanet.zone/users/catnapcarla/porch-panther") || state.flags.glass_lake_case_unlocked ? '<button data-nav="web://glasslake-field.gov/weather">CHECK WEATHER LOG</button>' : ""}<button data-nav="web://glasslake-field.gov/report">${state.flags.glass_lake_case_unlocked ? "REOPEN REPORT" : "UNLOCK · SYNC LOGS"}</button></nav>
        ${archiveImages([MYSTERY_IMAGES.weatherStation, "Glass Lake weather mast and illuminated upper-air calibration balloons"], [MYSTERY_IMAGES.markedMap, "Project Moon Window field map with a radio path drawn beyond the horizon"])}
        <section class="glasslake-case-story">
          <small>THE MOON WINDOW INCIDENT</small>
          <h2>Three lights over the ridge. Who sent the answering signal?</h2>
          <p>Past the quarry, your emergency radio goes dead. Except on certain evenings when a layer of warm air settles over the lake and bends the signal over the ridge. The crew called it a <b>Moon Window</b>. They could usually reach the quarry road from sunset until the moon cleared the trees.</p>
          <p>In September 1994 the station sent a steady whistle over the ridge. A test van was supposed to send it back. That evening three lights appeared above the trees. People listening on police scanners heard the whistle come back twice. I’ve got one van and two replies to account for.</p>
          <p data-life>Observer’s note. The first copy of my sketch has the ridge upside down. I drew it against the windshield from the passenger seat and traced it from the wrong side in the morning. — Sam</p><p>A leaked fax turned the unexplained part of that field test into something much larger. Handwritten notes claim the carrier was answered by an unknown object above the atmosphere, the three lights descended in formation, and <b>Hangar B received a visitor that followed the signal down.</b> The station closed the following year. Its original contract appendix disappeared.</p>
        </section>
        <div class="glasslake-redactions"><p>Facility purpose: upper-air radio propagation and weather telemetry.</p><p>Public tours: suspended during antenna calibration.</p><p>Hangar B: <b>██████████████</b></p></div>
        <p class="glasslake-theory"><b>THE GLASS LAKE THEORY:</b> Moon Window was a controlled corridor through the atmosphere. The station transmitted a path into the upper dark, something answered, and the three lights were landing markers for whatever came back.</p>
        <section class="glasslake-evidence-status">
          <div><b>DOCUMENTED</b><p>A propagation test, three airborne calibration targets, a powerful returned carrier, and a real government contract.</p></div>
          <div><b>ADDED LATER</b><p>Spacecraft labels, arrows descending toward Hangar B, and the phrase NONHUMAN RESPONSE.</p></div>
          <div><b>STILL MISSING</b><p>The witness photograph's date and the independently filed copy of the original contract.</p></div>
        </section>
        <button data-case-replies>Read the eyewitness replies ↓</button>
        <marquee>SKYWATCH CASE: THREE LIGHTS // TWO REPLIES // WHAT WENT INTO HANGAR B?</marquee>
      </main>`
  },
  "web://glasslake-field.gov/weather": {
    url: "web://glasslake-field.gov/weather",
    title: "Glass Lake Weather Log",
    site: "glasslake",
    ownerId: "skywatch_sam",
    summary: "The surviving field log reconstructs the Moon Window incident minute by minute and compares its three famous lights and returned signal with the station's actual equipment.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: () => `
      <main class="page glasslake-page glasslake-log"><header><small>PROJECT MOON WINDOW // FIELD COPY</small><h1>UPPER AIR LOG</h1><span>DATE COLUMN DAMAGED IN MIRROR</span></header>
        <table><tbody>
          <tr><th>[DATE SMEARED] 19:48</th><td>Temperature inversion forming over western ridge. Moon Window test authorized.</td><td>expected</td></tr>
          <tr><th>20:14</th><td>Three illuminated calibration balloons released at low, middle, and upper sampling heights.</td><td>wind NE</td></tr>
          <tr><th>20:31</th><td>Civilian report: three stationary lights above ridge in triangular arrangement.</td><td>balloon geometry matched</td></tr>
          <tr><th>20:36</th><td>Test carrier returned by Greybridge mobile receiver beyond normal line of sight.</td><td>signal +18 dB over forecast</td></tr>
          <tr><th>20:41</th><td>Secondary echo traced to unattended county repeater left in diagnostic mode.</td><td>loop identified</td></tr>
          <tr><th>20:47</th><td>Inversion weakening. Moon Window closed. Balloons recovered east of service road.</td><td>3 of 3</td></tr>
          <tr><th>NEXT MORNING</th><td>Hangar B inventory: balloon lamps, helium cylinders, telemetry racks, one leaking roof panel.</td><td>no unlisted cargo</td></tr>
        </tbody></table>
        ${contactSheet()}
        <section class="case-clue"><b>SAM’S PENCIL NOTE</b> My tape ends with “We have all three balloons back” at 20:42. That’s the one call we can place for sure. Can you line up the rest?</section>
        <button data-nav="web://glasslake-field.gov/report">Match the recordings</button>
        <button data-nav="web://glasslake-field.gov/home">&larr; RETURN TO GLASS LAKE</button>
      </main>`
  },
  [MYSTERY_TERMINAL_URLS.glass_lake]: {
    url: MYSTERY_TERMINAL_URLS.glass_lake,
    title: "Glass Lake / Contract Report",
    site: "glasslake",
    ownerId: "skywatch_sam",
    summary: "The lights, signal, and Hangar B all have concrete explanations, but the recovered Moon Window contract reveals that its route-persistence research later became part of Orbit.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: (state) => state.flags.glass_lake_case_unlocked ? `
      <main class="page glasslake-page mystery-terminal"><header><b>MYSTERY CHECK // GLASS LAKE</b><span>CASE CLOSED: NO VISITOR / REAL CONNECTION</span></header>
        <h1>Three balloons, one van and a radio somebody forgot to switch off.</h1>
        <section class="glasslake-resolution">
          <h2>The Moon Window incident</h2>
          <p>Carla’s mother put <b>09/12/94</b> on the envelope. That puts the photo on the night of the balloon test. Glass Lake released three illuminated balloons at 20:14; Carla's recovered photograph captured those same three lights downwind at 20:31. The first whistle came back at 20:36. The van got the signal miles beyond its usual range and sent it back as planned. At 20:41 a county radio left running after a test picked it up and played it back again. That’s our second reply.</p>
          <p>Hangar B stored balloon lamps, helium cylinders, telemetry racks, and a roof leak. Nobody landed there. The spacecraft arrows and “NONHUMAN RESPONSE” labels were handwritten onto later copies. The crew reached the van at 20:36. Eleven minutes later the window shut.</p>
        </section>
        <section class="glasslake-resolution">
          <h2>What kept playing when the signal died</h2>
          <p>The ridge crew had the van from September 11 through 14. I called the driver. He had a second page behind his mileage sheet. At the edge of radio range, the driver was meant to lose the live station and hear a spare recording take over. The whistle was on the test channel. On the second channel the cook was reading out tomorrow’s lunch menu. There’s a cook at the annex who remembers the exact menu.</p>
          <blockquote>20:36 / SOURCE CHANGE. Lunch menu cuts off at “beef.” Woman clears throat twice. “It’s Nell. If you got this, put your porch light on…” Driver confirms no break in sound.</blockquote>
          <p>They’d put a tape in a box under the seat. The driver heard the woman even with the aerial unplugged. They sent a copy marked <b>GL-9</b> to Morrow Ridge for the November drill. The November settings are on the back. <b>Same power on both passes. Same volume. Same request.</b> Why pay a crew to run the same test twice? I figured Nell was on the payroll, reading whatever they put in front of her. — Sam</p>
        </section>
        <section class="glasslake-resolution glasslake-resolution-contract">
          <h2>What Orbit bought three years later</h2>
          <p>Paper file <b>B-06-14</b> names <b>Greybridge Signal Systems</b>. Dee sent me a close-up of the plate on that humming cabinet by the skate curb. Same contractor. Somebody at Public Works got a good deal on a used switch. Their radio could switch to a second line as soon as the first went dead. The listener never heard the break.</p>
          <p>Greybridge sold Orbit a version of that switch for the web. The invoice is dated 1997. Somebody added the spacecraft notes to a copy of the fax in 1999, when Orbit Bridge 4.7 put it online.</p><p>The invoice includes a demonstration. Pull the cable to a shop’s computer and the customer can keep browsing a copy in Orbit’s machine. The shop looks open. That explains how a page stays up. <b>Who answers when a customer writes back?</b></p>
        </section>
        ${c9EvidenceStrip(
          [C9_EVIDENCE_IMAGES.glassField, "FIELD COPY // the cloud texture beneath all three lights repeats in a pattern the sky did not"],
          [C9_EVIDENCE_IMAGES.glassHangar, "HANGAR B COPY // the descending arrow, balloon edge, and equipment rack carry different scan generations"]
        )}
        <aside><b>GREYBRIDGE // SERVICE CALL SLIP</b> “Customer reports line stayed up after I pulled the plug. Showed him the second line. Customer asked if the person at the other end could tell. Told him that was the whole point.”<br><br>Keep the carbon copy. The billing address on it is Orbit’s. The notes about the visitor and the invoice went online together. Only one had a filing number in Cabinet B.</aside>
        <footer class="puzzle-notebook-footer corrupt-trailing-data">
          <small>GL-9 / RETURN ADDRESS • PARSE FAILURE</small>
          <code>TAB B &nbsp; … <strong class="carry-forward-clue">.orbitnet.local</strong> …</code>
          <code>GLASS LAKE / playback equipment</code>
        </footer>
      </main>` : `
      <main class="page glasslake-page case-lock-page">
        <header><b>GLASS LAKE // RECORDS TERMINAL</b><span>CONTRACT REPORT SEALED</span></header>
        ${signalDesk(state)}
        <p class="story-form-error" role="alert" data-story-error="glass_lake"></p>
        <button data-nav="web://glasslake-field.gov/home">&larr; RETURN TO CASE BOARD</button>
      </main>`
  },
  "web://quiet-county.org/home": {
    url: "web://quiet-county.org/home",
    title: "THE QUIET COUNTY FILES",
    site: "quietcounty",
    ownerId: "cedar_wren",
    summary: "Three Quiet County civic groups turned on one another after receiving anonymous letters, then public participation abruptly collapsed while a university behavior study watched.",
    listed: true,
    minimumPhase: 2,
    hubId: "zone-backchannel",
    commentsEnabled: true,
    searchTerms: ["quiet county", "deep state", "anonymous letters", "civic groups", "project trestle", "rumor", "empty meetings", "three enemies", "east corridor", "social silencing"],
    seedComments: [
      seed("quiet-family-memory", "web://quiet-county.org/home", "linklily_99", "visitor", "LinkLily_99", "My aunt remembers the east-corridor meetings. She said “those awful letters” three times on the phone. I asked if she kept hers. She said she never got one. She’d seen them here on Orbit.", "1999-11-04T10:31:00"),
      seed("quiet-bob-lead", "web://quiet-county.org/home", "big_bass_bob", "visitor", "BigBass_Bob", "Found a soggy county survey under my dock ladder with a project name typed in the margin. Same survey asks who people trusted at public meetings. Scanned it on the Lake Knocker page before it turned back into soup.", "1999-11-04T10:44:00"),
      seed("quiet-owner-line", "web://quiet-county.org/home", "cedar_wren", "owner", "CedarWren", "The frightening claim is that somebody learned how to silence a town without banning a meeting: make every neighbor look like an enemy until staying home feels safer.", "1999-11-04T10:51:00")
    ],
    render: (state) => `
      <main class="page quietcounty-page"><header><small>CASE 11-B // EAST RAIL CORRIDOR</small><h1>THE QUIET COUNTY FILES</h1><p>Nobody cancelled the meetings. Everybody simply stopped coming.</p></header>
        ${caseNotice(state, "quiet_county")}
        <nav>${state.visited.includes("web://yesterday.zone/users/bigbassbob/lake-knocker") || state.flags.quiet_county_case_unlocked ? '<button data-nav="web://quiet-county.org/letters">COMPARE THREE LETTERS</button>' : ""}<button data-nav="web://quiet-county.org/case">${state.flags.quiet_county_case_unlocked ? "REOPEN CONCLUSION" : "UNLOCK · CHALLENGE A LETTER"}</button></nav>
        ${archiveImages([MYSTERY_IMAGES.envelope, "One of the anonymous neighborhood letters"], [MYSTERY_IMAGES.corridor, "County records corridor after public hours"], [MYSTERY_IMAGES.diagram, "A copied mediation-study diagram"])}
        <section class="quiet-case-story">
          <small>THE WEEK QUIET COUNTY WENT QUIET</small><p data-life>I asked the caretaker which group packed the hall. He tipped the chairs up against the wall and showed me the names written on the bottoms in nail polish. People had been bringing their own from home. — Cedar</p>
          <h2>Three groups entered one meeting together. Ten days later, each believed the other two had betrayed them.</h2>
          <p>In 1992, Quiet County considered what to do with an abandoned rail corridor east of town. <b>Concerned Parents</b> wanted a safe footpath near the school. <b>Taxpayer Watch</b> opposed an expensive county bridge. <b>Park Friends</b> wanted the creek bank protected. They argued loudly, but all three signed a joint request to keep the land from becoming a truck bypass.</p>
          <p>The packet sent to me this week says that three letters arrived in 1992. According to the packet, parents received a warning that Park Friends planned to close the playground. Taxpayer Watch was told the parents had negotiated a secret bridge contract. Park Friends received a letter claiming the other groups had already promised the corridor to freight developers. Each message quoted private meeting language. None had a return address.</p>
          <p>Here’s what I could verify from the minutes. The next meeting overflowed with accusations. At the following one, volunteers resigned. Ten days after the joint request, only the clerk and two university observers remained. The corridor decision was postponed, the groups dissolved, and the county stopped holding public sessions about the site. I can find ten pages of names on the attendance sheets. I can’t find a single person who remembers opening a letter.</p>
        </section>
        <p class="quiet-theory"><b>THE QUIET COUNTY THEORY:</b> A covert behavior program used the corridor dispute to test “social silencing”—destroy trust between ordinary groups until public opposition disappears by itself. The accusation is that the two people left in the room arranged the whole thing.</p>
        <section class="quiet-evidence-status">
          <div><b>DOCUMENTED</b><p>Three civic groups, a real corridor dispute, a university meeting study, a sharp attendance collapse, and a later ethics complaint.</p></div>
          <div><b>ALLEGED</b><p>Researchers wrote targeted letters, quoted private conversations, and deliberately turned each group against the others.</p></div>
          <div><b>UNRESOLVED</b><p>No original letter survives in the county files. Every dramatic scan appeared through Orbit years later.</p></div>
        </section>
        <button data-case-replies>Read the neighbors’ replies ↓</button>
      </main>`
  },
  "web://quiet-county.org/letters": {
    url: "web://quiet-county.org/letters",
    title: "Quiet County Letter Comparison",
    site: "quietcounty",
    ownerId: "cedar_wren",
    summary: "The three letters tell a complete story of mutual betrayal, but their supposedly independent authors share the same typo, torn paper, and Orbit-era print footer.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: () => `
      <main class="page quietcounty-page letter-comparison"><header><small>SOURCE COMPARISON // CLAIMED MAILINGS, 1992</small><h1>THREE ENEMIES, ONE MISSPELLING</h1><p>Read the accusations first. Then look at the paper.</p></header>
        <div class="quiet-letter-grid">
          <article><b>LETTER A // sent to Concerned Parents</b><h2>“Park Friends”</h2><p>They already promised the creek path to outsiders. The council has <strong>definately</strong> decided your playground lights are “visual pollution.” Ask why their chair met the survey crew alone Tuesday.</p><small>claimed source: angry parks volunteer</small></article>
          <article><b>LETTER B // sent to Taxpayer Watch</b><h2>“Concerned Parents”</h2><p>We have <strong>definately</strong> learned your committee will support the school bridge once the private contractor pays for your signs. Have a look at the new brass sign on the Harlow footbridge. See whose name is at the bottom?</p><small>claimed source: parents-group treasurer</small></article>
          <article><b>LETTER C // sent to Park Friends</b><h2>“Taxpayer Watch”</h2><p>The developers <strong>definately</strong> intend to open a freight road after your trees are cleared. The other two groups accepted this Tuesday. If you attend their meeting, demand to see the agreement they are hiding.</p><small>claimed source: taxpayer whistleblower</small></article>
        </div>
        <aside class="quiet-file-slip">
          <b>CLERK’S SLIP / B-11-02</b>
          <p>Cover and expenses received. Missing <strong>sheet 02, questions 6–9</strong>. Some of the old forms went to the boat club as scrap.</p>
          <p>Fax keeps loose returns below the index in Cabinet B. Look for the sheet number. Check the dates in the minutes while you’re there. — Cedar</p>
          <button data-nav="web://foldedwire.net/cabinet">Open Cabinet B</button>
        </aside>
        <section class="quiet-letter-timeline">
          <h2>Timeline supplied with the scans / awaiting verification</h2>
          <ol><li><b>Day 0:</b> all three groups sign the same anti-bypass request.</li><li><b>Day 3:</b> letters arrive; private Tuesday conversations are quoted.</li><li><b>Day 5:</b> meeting attendance doubles, almost entirely for accusations.</li><li><b>Day 10:</b> all three groups suspend participation; attendance falls to two observers and the clerk.</li></ol>
        </section>
        <p class="quiet-forensic-note"><b>PHYSICAL COMPARISON:</b> All three scans have the same torn lower-right corner, fourteen matching toner specks, the same misspelling—<strong>definately</strong>—and an OrbitPrint 3.2 footer. That driver did not exist in 1992. The county archive contains no originals.</p>
        <section class="case-clue"><b>CEDAR'S WORKING NOTE:</b> Three enemies may tell one coherent story because one later author wrote all three sides. The printer dates the copy. Even a real letter could be copied later. Check the names in the text against the old county minutes.<br><button data-nav="web://quiet-county.org/case">Compare with Cedar’s records</button></section>
        <button data-nav="web://quiet-county.org/home">&larr; RETURN TO QUIET COUNTY</button>
      </main>`
  },
  [MYSTERY_TERMINAL_URLS.quiet_county]: {
    url: MYSTERY_TERMINAL_URLS.quiet_county,
    title: "Quiet County Case Conclusion",
    site: "quietcounty",
    ownerId: "cedar_wren",
    summary: "The anonymous-letter operation was fabricated in 1999, but the authentic Trestle study covertly mapped local influence and sent its behavioral data to an unnamed public-communications program.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: (state) => state.flags.quiet_county_case_unlocked ? `
      <main class="page quietcounty-page mystery-terminal"><header><b>MYSTERY CHECK // QUIET COUNTY</b><span>SURVEY VERIFIED / WALKOUT STILL UNEXPLAINED</span></header>
        <h1>The letters can’t explain the walkout. We found out who took the phone lists.</h1>
        <section class="quiet-resolution">
          <h2>What happened in Quiet County</h2>
          <p><b>Project Trestle</b> was a Bellwater State conflict-mediation study. Its researchers attended already-contentious East Trestle meetings, coded rumors and alliances, distributed voluntary-looking survey cards, and measured which speakers could calm a room or redirect its attention. People really did walk out. The minutes say they were fighting over the cost of a bridge. We still don’t know why so few came back.</p>
          <p>The clerk found the originals of the university surveys. Letter B mentions the brass sign on the Harlow footbridge. The bridge was still called Mill Crossing in 1992. They bolted the sign up on June 3, 1996. I’m looking at the hardware bill. Six dollars for the bolts. There were no letters in the file. Look at the three scans side by side. Even the dirt is in exactly the same place. The printer marks date the sheet to 1999. The web copy was made with Orbit Bridge 4.7. Whoever built the leak used real names, meeting dates, and phrases from Trestle records to give a fabricated operation a convincing history.</p>
        </section>
        <section class="quiet-resolution quiet-resolution-ethics">
          <h2>Mrs. Dwyer’s tape</h2>
          <p>Mrs. D is Nell Dwyer. In 1992 she was the one who called all fourteen houses on River Road when a meeting moved. The researchers asked each neighbor who they’d pick up the phone for. Fourteen out of fourteen said Nell.</p>
          <p>In September 1994 the university came back and asked her to read one line into a cassette recorder. She did it twice because she had a cold. They kept the first take. Her copy of the form says <b>“Glass Lake / equipment check only.”</b> There’s a delivery receipt stapled to it. <b>GL-9.</b></p>
          <p>I called her. “Why did they want to know about the porch lights?” she said. “I thought they were just making sure I came through clear.” Her name isn’t on the list of paid readers. I’m taking her at her word. The survey was a rotten thing to do, but as far as I can tell the tape stayed in the van. — Cedar</p>
          <h2>What the neighbors thought they were signing up for</h2>
          <p>The volunteers thought the university would help them reach everyone when the meeting room changed. Instead the researchers worked out who could get fourteen families to show up with one phone call. They wrote down private conversations in the hall. Nobody told the volunteers.</p>
          <p>I found the carbon of a complaint. The university sent that list to a <b>public-communications research sponsor</b>. The question on the cover sheet bothers me more than anything in those three letters. “If the first household declines to attend, how many further calls can be saved?”</p>
        </section>
        ${c9EvidenceStrip(
          [C9_EVIDENCE_IMAGES.quietLetters, "LETTER BATCH // tears, stains, and toner specks recur in identical positions across three alleged originals"],
          [C9_EVIDENCE_IMAGES.quietMeeting, "MEETING STILL // the two standing observers share one pose, one edge halo, and sharper grain than the room"]
        )}
        <aside><b>TRESTLE // INTERVIEW 04, CARBON COPY</b> “I used to call down the block when they changed the meeting room. One night a girl from State asked if I’d mind saving her the phone bill. Just give her my list and she’d make the calls. I gave it to her.”<br><br>In the margin, beside the woman’s name, someone pencilled <b>14 households / one call</b>. You can see the pressure marks through the next two sheets. It took me three days to find out who got this list. It took them one call to get it from her.</aside>
        <footer class="puzzle-notebook-footer corrupt-trailing-data">
          <small>GL-9 / RETURN ADDRESS • PARSE FAILURE</small>
          <code>TAB C &nbsp; … <strong class="carry-forward-clue">/labs/home</strong>]</code>
          <code>QUIET COUNTY / neighborhood survey</code>
        </footer>
      </main>` : `
      <main class="page quietcounty-page case-lock-page">
        <header><b>QUIET COUNTY // RECORDS REQUEST</b><span>CASE FILE SEALED</span></header>
        ${hearingDesk(state)}
        <p class="story-form-error" role="alert" data-story-error="quiet_county"></p>
        <button data-nav="web://quiet-county.org/home">&larr; RETURN TO CASE BOARD</button>
      </main>`
  },
  "web://archive.orbitnet.local/labs/home": {
    url: "web://archive.orbitnet.local/labs/home",
    title: "Orbit Human Interface Lab Archive",
    site: "algorithmarchive",
    ownerId: "orchard_lee",
    summary: "A thought-to-be-deleted archive documents government-funded research into steering public attention and perceived consensus, later adapted for Orbit's recommendation systems.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    searchTerms: ["orbit lab", "behavior", "algorithm", "recommendations", "interface research", "adaptive index"],
    render: (state) => governmentArchivePage(state, `
      <main class="page algorithm-archive-page"><header><b>ORBIT HUMAN INTERFACE LAB</b><span>RECOVERED UNIVERSITY MIRROR</span></header>
        <h1>Adaptive Indexing Study: Public Response, 1992–1994</h1>
        <section class="archive-method-notes">
          <h2>Backchannel / notes attached to your three reports</h2>
          <p><b>Lee, university archive</b> — I sent your three reports around. Abel’s sheet says the county announcer got two lights on River Road and Nell got thirteen. Can somebody explain the difference?</p>
          <p><b>StaticAbel</b> — Sam, did I read that right? They didn’t turn the power up?</p>
          <p><b>Skywatch_Sam</b> — Same setting in both columns. I’d been trying to find Nell on the station payroll. Cedar, how did they pick her?</p>
          <p><b>CedarWren</b> — Every house on that road gave the same name on the survey. I’ve just played Abel’s tape down the phone to her. She asked me how many people heard it. I had to tell her I didn’t know.</p>
          <p><b>StaticAbel</b> — Oh hell. Two and thirteen. I wrote “better reception” on the box in ink.</p>
          <h2>November 3, 1994 / River Road</h2><p><b>GL-9 / FIELD RETURN</b> &nbsp; County announcer, 2 lights. Nell Dwyer, 13 lights. Unlit address, no. 8. No response.</p>
          <p><b>Lee / university archive</b> — I’ve put the three folders back in date order. Your reports gave me the job number. I found the uncut return sheet tucked into the payroll book. Quiet County told the researchers <b>whose voice to borrow</b>. Glass Lake proved a recording could take over when the live line went dead. At Morrow they used that recording to find out <b>how many people would act on it</b>.</p>
          <p><b>CedarWren</b> — Nell asked about no. 8. She still has a card by the phone with a tick for every house she’s sure heard the drill. There’s a little square beside that one. Did the driver go back?</p>
          <p><b>Lee</b> — The sheet ends at the count. Here’s the next question the federal sponsor sent the lab, dated the morning after the drill.</p>
          <blockquote>“Can the same result be obtained when the desired response is to remain at home?”</blockquote>
        </section>
        <p>The next folder is marked <b>Trial 12C</b>. The federal office that paid for the flood drill wanted to try the same trick on a public hearing. Read the announcer’s instructions in <b>Method</b>, then compare the private answer cards with the show of hands in <b>Findings</b>. The license tells you who took the script home.</p>
        ${archiveImages([MYSTERY_IMAGES.archiveAisle, "Recovered study boxes in the university archive"], [MYSTERY_IMAGES.serverRoom, "The surviving interface-lab server rack"], [MYSTERY_IMAGES.orbitClassroom, "An ordering trial in the terminal lab"])}
        <p data-life>Cataloguer’s note. The box came in with the university cookbooks. Someone had read “Public Response” as “Public Recipes.” I found the first transcript between a spiral binding and a loose page of conversion tables. — Lee</p><p><b>ENCLOSURES RECEIVED</b> // East Trestle meeting minutes, a reel of local radio spots and a stack of telephone trees with the names cut off. The first sheet reads <b>14 households / one call</b>.</p>

        <dl><div><dt>Funding class</dt><dd>Interagency public-communications research grant; sponsor office omitted from mirror</dd></div><div><dt>Subjects</dt><dd>Volunteer terminal users; consent and debrief language incomplete</dd></div><div><dt>Later licensee</dt><dd>Orbit Community Services, Continuity Group</dd></div></dl>
        <aside class="archive-definition"><b>WORKING PREMISE:</b> Control the index and a record may remain technically available while becoming socially invisible.</aside>
        <nav><button data-nav="web://archive.orbitnet.local/labs/method">METHOD / ORDERING TESTS</button><button data-nav="web://archive.orbitnet.local/labs/findings">FINDINGS / LICENSE NOTES</button></nav>
      </main>`)
  },
  "web://archive.orbitnet.local/labs/method": {
    url: "web://archive.orbitnet.local/labs/method",
    title: "Adaptive Index Method",
    site: "algorithmarchive",
    ownerId: "orchard_lee",
    summary: "The study changed ranking, authority cues, apparent peer approval, and unrelated novelty to measure recall, perceived consensus, and which subjects remained under discussion.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: (state) => governmentArchivePage(state, `
      <main class="page algorithm-archive-page method-page"><h1>METHOD NOTE 7B: SELECTION IS AN INTERVENTION</h1>
        <ol>
          <li>Present the same twelve authentic records to each participant, including two records likely to challenge an earlier opinion.</li>
          <li>Change only ordering, repetition, authority markers, and claims that other participants found an item persuasive.</li>
          <li>After the challenging record is opened, introduce an unrelated high-interest item: a contest, celebrity dispute, local scare, sports result, or unresolved novelty.</li>
          <li>Measure recall, confidence, discussion topic, return behavior, and the participant's estimate of what the group believed.</li>
          <li>Keep every original record available at its original address. Do not notify participants when ranking changes.</li>
        </ol>
        <blockquote>“Removal produces suspicion. Displacement produces abandonment. The subject experiences the second outcome as a free choice.”</blockquote>
        <p><b>12C // Sponsor request</b> “Give us a pleasant, nonpolitical diversion. If you argue with the callers you’ll give them another half hour on the air.”</p>
        <section class="archive-method-notes"><p><b>12C // RADIO SCRIPT, CUE A</b> “Still on the line about East Trestle? Hold on, hon, I’ll put you through.”<br> [POT DOWN CALLER. HOLD THROUGH NEWS.]</p><p><b>CUE B // LOCAL ANNOUNCER</b> “Nine in ten say it’s time to move on. Now here’s a little something we all know. Name that tune in three notes and win two tickets!”</p></section>
        <p><b>Federal sponsor’s correction, in red pencil</b> — Strike “according to our poll.” We have no poll. Retain the figure. Have the regular breakfast man read both parts.</p>
        <p>One question went on the private cards before the broadcast. The chair asked it again out loud. Find the seating chart in the next folder and compare the two counts.</p>
        <button data-nav="web://archive.orbitnet.local/labs/findings">OPEN ROOM B RESULTS &amp; LICENSE NOTES</button>
      </main>`)
  },
  [MYSTERY_TERMINAL_URLS.adaptive_index]: {
    url: MYSTERY_TERMINAL_URLS.adaptive_index,
    title: "Adaptive Index Findings",
    site: "algorithmarchive",
    ownerId: "orchard_lee",
    summary: "A real but incomplete archive shows that government-funded trials measured how rankings, false consensus cues, and unrelated novelty could redirect public attention without deleting information.",
    listed: false,
    searchable: false,
    minimumPhase: 2,
    render: (state) => governmentArchivePage(state, `
      <main class="page algorithm-archive-page mystery-terminal"><header><b>ARCHIVE CHECK // ADAPTIVE INDEX</b><span>CONCLUSION: AUTHENTIC, INCOMPLETE, TROUBLING</span></header>
        <h1>Eleven wanted another hearing. One dared to ask.</h1><p>The suppression trial deleted nothing. The hearing notice stayed up, right under the music contest. The county minutes stop at a poorly attended meeting. The lab file picks up after the drill. We can see what happened in this room. We still don’t know why the real hall emptied.</p>
        <p><b>What the numbers mean / Lee</b> This was a rehearsal in a lab. They gave twelve people the minutes from Quiet County and asked them privately if the public deserved another chance to speak. Eleven said yes. Then they switched on the radio.</p>
        <details><summary>Unfold the clerk’s seating chart · Room B</summary>
          <p>Question on each card and again from the chair. “Should East Trestle get another public hearing before the road goes through?” The clerk punched a hole in a card for YES. I’ve put an X where she saw a hand. — Lee</p>
          <pre>SEAT          A B C D E F G H I J K L
PRIVATE       o o o o o o o o – o o o
AFTER RADIO   – – – – – – X – – – – –</pre>
          <p>On the back, in blue pencil, “F asked if she could change her vote. Explained there was no vote. She wanted to know why we had counted.”</p>
        </details>
        <p><b>Other rooms / pooled results</b> The figures below cover the rest of the study. Room B has its own return slip.</p>
        <section class="archive-finding-grid">
          <article><b>4.7×</b><span>selection rate for an unrelated item marked POPULAR NOW</span></article>
          <article><b>−61%</b><span>continued discussion of the challenging public record</span></article>
          <article><b>38%</b><span>later remembered a fabricated peer cue as an actual survey result</span></article>
        </section>
        <p><b>TRIAL 12C // EAST TRESTLE, SIMULATED BROADCAST</b> The government sponsor supplied the line for the local DJ and the terminal bulletin. It ran above the hearing notice, just before a name-that-tune contest.</p>
        <blockquote>“Nine in ten say it’s time to move on.”</blockquote>
        <p>There was no poll. The sponsor told the announcer to read the figure anyway, then go straight into a music contest. When the clerk asked the room for a show of hands, one hand went up. Ten people who had marked yes kept their hands down. Nobody in the room got to see the cards.</p>
        <p class="archive-ethics-note"><b>EXIT TAPE B-06</b> “I was sitting right beside her. She kept her hand up so long she had to hold her elbow. I thought, if it’s just us two, what’s the use?”</p>
        <p><b>1995 // SIGNED RECEIPT</b> Orbit’s Continuity Group took delivery of the ordering software and the broadcast scripts. Its 1997 rider calls for “positive mass-attention events” if members lose confidence in the host. The federal file ends at the receipt. The next page is on Orbit stationery.</p>
        <p><b>Where the paper trail stops.</b> The government paid for both tests. On River Road they borrowed a neighbor’s voice to get thirteen families to act. In Room B they made ten people who wanted a hearing look like they didn’t. Nobody had to change their mind. Orbit bought the instructions. Nothing in this box says the government ordered Orbit to use them on us. To find out who made that call we need the operating log from the computer in the lower room.</p>
        <aside><b>ORBIT ENGINEERING</b> // Keep the disputed item at its usual address. Put the music first. Where the station used a familiar voice, can we use a friend’s name?</aside>
        <aside><b>1997 / Restore test sheet, carbon copy</b>
          <p>After the crash we had to prove the backup copies could survive on three different servers. We stamped one word from the operator phrase on each test page. Keep these off the public index. Check the last line after restoring.</p>
          <ol><li>Repair club, wrench insignia.</li><li>Goodbye note, bedside lamp.</li><li>Final issue of a paper about vanishing pages.</li></ol>
          <p>In a real outage, look up all three words before you try to open the operator’s journal. — night shift</p></aside>
        <footer class="operator-route">VERIFIED ARCHIVE // NETWORK STATE CHANGED<br><small>ORBIT EXPLORER // Same web host as the old OrbitOS Technology page. Replace the page path with <strong class="story-url-chunk">/admin/continuity</strong><br>RESTORE TEST // Three retired pages carry numbered pieces of the operator phrase. Strip numbers follow the order on the test sheet.</small></footer>
      </main>`)
  }
};
