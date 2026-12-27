import { ringArt, ringToy } from "./barn-war";
import { clip } from "./gif-bin";
import { zonePhoto } from "./randy-photos";
import type { GameState, PageDefinition } from "./types";

export const BARNRAISERS_ZONE_URL = "web://orbitnet.local/zones/barnraisers";
export const BYTE_BARN_BITES_ZONE_URL = "web://orbitnet.local/zones/bytebarnbites";
export const WIDEWORLD_URL = "web://wideworld.online/orbit-reunion";
export const WIDEWORLD_ARCHIVE_URL = "web://wideworld.online/company/silverdial-bridge";
export const RANDY_FIRST_URL = "web://freshorbit.zone/users/bigrandy/checkingin";
export const RANDY_ZONE_PAGES = [
  { zoneId: "newcomers", url: RANDY_FIRST_URL, title: "Checking In", topic: "ORBIT" },
  { zoneId: "gamegrid", url: "web://gamegrid.zone/users/bigrandy/powerplayer", title: "Power Player", topic: "POWER PLAYERS" },
  { zoneId: "petplanet", url: "web://petplanet.zone/users/bigrandy/animalpal", title: "Animal Pal", topic: "ANIMAL PALS" },
  { zoneId: "cozycommons", url: "web://cozycommons.zone/users/bigrandy/grillcaptain", title: "Grill Captain", topic: "BACKYARD GRILLS" },
  { zoneId: "xtreme", url: "web://xtreme.zone/users/bigrandy/maximumedge", title: "Maximum Edge", topic: "EXTREME SPORTS" },
  { zoneId: "fanverse", url: "web://fanverse.zone/users/bigrandy/superfan", title: "Super Fan", topic: "FAN CULTURE" },
  { zoneId: "yesterday", url: "web://yesterday.zone/users/bigrandy/goodoldays", title: "Good Old Days", topic: "THE GOOD OLD DAYS" },
  { zoneId: "soundwave", url: "web://soundwave.zone/users/bigrandy/hitmaker", title: "Hit Maker", topic: "HOT MUSIC" },
  { zoneId: "backchannel", url: "web://backchannel.zone/users/bigrandy/truthcaptain", title: "Truth Captain", topic: "THE REAL TRUTH" }
] as const;
export const RANDY_PAGES = RANDY_ZONE_PAGES.map((page) => page.url);

export const FEUD_MEMBERS = {
  barnraisers: [
    { ownerId: "barnbeat_ben", handle: "BarnBeat_Ben", title: "MASTER COVER INDEX", url: "web://barnraisers.zone/users/ben/index", blurb: "Every known cover, badge, dub, and tape-trading branch." },
    { ownerId: "rhymetape_rico", handle: "RhymeTape_Rico", title: "CROOKED CLAP ARCHIVE", url: "web://barnraisers.zone/users/rico/clap", blurb: "A sample-by-sample defense of the original jingle." },
    { ownerId: "subbass_simon", handle: "SubBass_Simon", title: "REMIX LABORATORY", url: "web://barnraisers.zone/users/simon/lab", blurb: "Loops, stems, technical notes, and responsible bass." }
  ],
  bytebarnbites: [
    { ownerId: "safetypin_sid", handle: "SafetyPin_Sid", title: "SELLING OUT IS STILL SELLING", url: "web://bytebarnbites.zone/users/sid/manifesto", blurb: "An anti-commercial manifesto with its own unauthorized remix." },
    { ownerId: "tapeattic_tess", handle: "TapeAttic_Tess", title: "BETTER FORGOTTEN COMMERCIALS", url: "web://bytebarnbites.zone/users/tess/archive", blurb: "Old local jingles that deserve the attention more, according to Tess." },
    { ownerId: "lagmaster_99", handle: "LagMaster_99", title: "JINGLE TIER LIST", url: "web://bytebarnbites.zone/users/lagmaster/tiers", blurb: "Rankings, Byte Barn roasts, and one diss remix nobody authorized." }
  ]
} as const;

const esc = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function zonePage(kind: keyof typeof FEUD_MEMBERS, state: GameState) {
  const pro = kind === "barnraisers";
  const updates = state.storyPhase >= 7
    ? `<aside class="revival-truce"><b>JOINT STATEMENT: WE SAVED THE NETWORK FIRST.</b> Patch verified. Clean tapes mirrored. The feud resumes below, because ${pro ? "the original clap still matters" : "nostalgia still requires adult supervision"}.</aside>`
    : state.storyPhase === 6
      ? `<aside class="revival-truce"><b>FEUD PAUSED.</b> ${pro ? "Sid just mailed me a clean copy of my own master list. The public one has a man selling family reunions over the return address." : "I had to lend Ben a copy of his own list. If the man in sunglasses is covering your page too, call Mack."} Computer Help has the fix in the WW-22.6 thread. <button data-open="bbs">Orbit Terminal</button></aside>`
    : state.storyPhase === 5
      ? `<aside class="revival-update"><b>MAILBAG / WHO MADE THIS DUB?</b> ${pro ? "Someone made a Pet Planet edition of the picnic page. Same guy. Same number. Read them back to back and tell me he wrote both." : "You can put your name on the cover. I still want to see who paid to press it."} Check the page signatures. <button data-nav="${RANDY_FIRST_URL}">Picnic notice</button> <button data-nav="${RANDY_ZONE_PAGES[2].url}">Pet Planet copy</button></aside>`
    : state.storyPhase >= 4
      ? `<aside class="revival-update"><b>BYTE BARN FOREVER UPDATE:</b> ${pro ? "We knew the crooked clap could fill an expo hall." : "A corporate nostalgia festival is still a corporate nostalgia festival. Yes, we have tickets."}</aside>`
      : "";
  return `<main class="page feud-zone ${pro ? "barnraisers" : "barnbites"}">
    <header>${ringArt(pro?"barn":"bite")}<small>${pro?"THE HOME DUBBING SOCIETY • SIDE A":"THE LOCAL AD RESISTANCE • SIDE B"}</small><h1>${pro ? "BARNRAISERS" : "BYTE BARN BITES!"}</h1><p>${pro ? "PRESERVE IT · FLIP IT · PASS THE TAPE" : "NOSTALGIA IS NOT ABOVE CRITICISM (OR REMIXING)"}</p></header>
    <nav><button data-nav="web://home">ORBIT HOME</button><button data-nav="${pro ? BYTE_BARN_BITES_ZONE_URL : BARNRAISERS_ZONE_URL}">VISIT THE OPPOSITION</button></nav>
    ${updates}<section class="feud-member-grid">${FEUD_MEMBERS[kind].map((member) => `<button data-nav="${member.url}">${ringArt(member.ownerId)}<strong>${member.title}</strong><b>${member.handle}</b><small>${member.blurb}</small></button>`).join("")}</section>
    <footer>${pro ? "TAPE TRADES REQUIRE LABELS" : "NO BRANDS ARE SAFE FROM A THREE-CHORD REVIEW"}</footer>
  </main>`;
}

function ringIssue(id: string) {
  switch (id) {
    case "barnbeat_ben": return {
      home: "web://freshorbit.zone/users/barnbeatben/home",
      body: `<aside>${clip("tapeworm")}${clip("dub","Tape tree")}<br>1 copy in<br>2 copies out</aside>
        <h2>Which tape did you get?</h2>
        <details><summary>01 • Door chime before the clap</summary>Chip’s store copy. Please leave the door on there. That’s how I know it’s his.</details>
        <details><summary>02 • Somebody says “again”</summary>My little brother. Rico copied mine. If you can hear a second “again” in the other ear you’ve got Rico’s.</details>
        <details><summary>03 • Hiss, then a bus going by</summary>Simon recorded the speaker through an open window. This branch has been to two other towns and back.</details>
        <p>Write down who gave you yours. I’ve got three boxes that just say ORIGINAL.</p>`,
      encore:"The CD booklet has a family tree! They left my brother off. He’s taking it very well considering he’s eight."
    };
    case "rhymetape_rico": return {
      home:"web://soundwave.zone/users/rhymetaperico/home",
      body:`<figure>${clip("note") }<b>31</b> ms LATE</figure>
        <p>Everybody who sends me a “clean” copy has moved the clap. Here’s what they keep fixing.</p>
        <div class="beat-paper"><b>COUNT</b>1 · 2 · 3 · 4<br><b>CLAP</b>· · &nbsp;X · · &nbsp;X</div>
        <details><summary>Read the note on the sleeve</summary>The clap is late by 31 milliseconds. That is the entire pocket. Drop the needle, walk to the kitchen. If you step on the loose tile a little late, you’ve got it.</details>`,
      encore:"Heard the festival mix in a cab. Driver got the clap exactly right on the steering wheel."
    };
    case "subbass_simon": return {
      home:"web://soundwave.zone/users/subbasssimon/home",
      body:`<div class="sample-head">${clip("wavefile")}<b>64K / SAMPLE LOG</b></div>
        <details open><summary>01 &nbsp; HUM.RAW</summary>Refrigerator behind the counter. Runs a little sharp when the motor kicks in. Do not normalize. I want the hiss.</details>
        <details><summary>02 &nbsp; CLAP.RAW</summary>Rico sent me a ruler in the mail. 31 milliseconds. I’ve left it there.</details>
        <details><summary>03 &nbsp; CHIP.RAW</summary>Cut the “no” off “no mystery parts.” Now it sounds like Chip’s trying to sell you some.</details>${clip("onair","On air")}`,
      encore:"Wrote down my settings before the festival. Came home with somebody else’s jacket. If you find a recipe for bass in the left pocket, write me."
    };
    case "safetypin_sid": return {
      home:"web://soundwave.zone/users/safetypinsid/home",
      body:`${clip("mute","No MIDI")}<h2>FREE AD SPACE</h2>
        <p>Chip gets his store name in the chorus. I get two drink tickets and a ride home in the back of a van with the amp.</p>
        ${clip("spikes")}<details><summary>SO WHY’D YOU RECORD IT, SID?</summary>I wanted to find out if a roomful of people would shout “NO MYSTERY PARTS” without the music. They would. They kept doing it while we packed up.</details>`,
      encore:"We attended for research. The research had an encore."
    };
    case "tapeattic_tess": return {
      home:"web://fanverse.zone/users/tapeattictess/home",
      body:`<div class="vhs-label">TESS / LOCAL SPOTS<br>SP &nbsp; 1993 &nbsp; <s>BASEBALL</s></div>
        <h2>The vacuum gets a solo</h2>
        <p>Byte Barn is catchy. The Dew Drop Carpet Warehouse spot has a key change and a haunted vacuum.</p>
        <details><summary>▷ 00:16 &nbsp; read the subtitles</summary>[woman screaming] [vacuum screaming in harmony] [both] “We’ll come to YOU!”<br>I did the captions myself. You can tell which one’s the vacuum. It can hold a note.</details>${clip("pearls")}`,
      encore:"I made a tape of the ads BETWEEN the festival songs. Ask nicely."
    };
    case "lagmaster_99": return {
      home:"web://gamegrid.zone/users/lagmaster99/home",
      body:`${clip("spikes")}<table><tbody><tr><th>S</th><td>MY DISS REMIX</td></tr><tr><th>A</th><td>Original crooked clap</td></tr><tr><th>B</th><td>Anything under four air horns</td></tr></tbody></table>
        <details><summary>APPEAL A RANKING ${clip("pointer")}</summary>Put your best air horn FIRST. I get a lot of these. No, you can’t have S. I made the chart.</details>`,
      encore:"Festival sound guy handed me a pair of earplugs before I even said my name."
    };
    default: throw new Error("No ring page for " + id);
  }
}

function memberPage(member: (typeof FEUD_MEMBERS)[keyof typeof FEUD_MEMBERS][number], pro: boolean, state: GameState) {
  const later = state.storyPhase === 6 ? `<section class="feud-emergency"><h2>NETWORK PRESERVATION BREAK</h2><p>The feud can wait. Save clean copies, write down unfamiliar object names, and use ByteForge if the web page starts recommending minivans.</p><button data-open="bbs">OPEN ORBIT TERMINAL</button></section>` : state.storyPhase >= 7 ? `<section class="feud-emergency"><h2>CLEAN MIRROR VERIFIED</h2><p>We saved the network together. This does not mean the other ring is right about the clap.</p></section>` : "";
  const issue = ringIssue(member.ownerId);
  return `<main class="page feud-member ${pro ? "barnraisers" : "barnbites"} trade-${member.ownerId}">
    <header><button data-nav="${pro ? BARNRAISERS_ZONE_URL : BYTE_BARN_BITES_ZONE_URL}">← RING INDEX</button><small>${esc(member.handle)} PRESENTS</small><h1>${esc(member.title)}</h1></header>
    ${ringToy(member.ownerId)}
    <section class="feud-zine">${issue.body}</section>
    ${state.storyPhase >= 4 ? `<blockquote class="encore">${issue.encore}</blockquote>` : ""}
    ${later}<footer><button data-nav="${issue.home}">${esc(member.handle)}’s page</button><button data-nav="${pro ? BYTE_BARN_BITES_ZONE_URL : BARNRAISERS_ZONE_URL}">${pro ? "READ A COMPLAINT" : "READ A DEFENSE"}</button></footer>
  </main>`;
}

function wideWorldPage(state: GameState) {
  const filed = state.infection.evidenceIds.includes("wideworld-acquisition");
  return `<main class="page wideworld-page"><header><b>WIDEWORLD</b><span>ONLINE</span><small>THE WHOLE INTERNET, HELPfully ORGANIZED™</small></header>
    ${state.storyPhase >= 7 ? `<aside class="wideworld-denial"><b>GATEWAY STATUS NOTICE</b><p>WideWorld denies intentionally altering Orbit community pages. The Community Accelerator gateway has nevertheless been disabled while we review certain inherited SilverDial components.</p></aside>` : ""}
    <section class="wideworld-hero"><h1>THE ORBIT REUNION DIRECTORY</h1><p>WideWorld Online welcomes returning Orbit members with improved regular-web compatibility, one convenient index, and absolutely no need to understand how the bridge works.</p><div><b>16,402</b><span>community objects accelerated</span></div></section>
    <section class="wideworld-columns"><article><h2>ONE PHOTO. EVERY INTEREST.</h2><p>Just tell our mall representative where to send the prints. Our editors supply a new background and a personal greeting for each community.</p>
    ${state.storyPhase >= 5 ? `<button data-nav="${RANDY_FIRST_URL}">Sample order #441</button> <button data-nav="${RANDY_ZONE_PAGES[2].url}">Pet edition</button>` : ""}
    <p><b>Already host a community?</b> Your visitors receive these introductions automatically. Ask about our placement-free rate.</p></article>
    <article><h2>WHO GETS THE BILL?</h2><p>Still receiving invoices addressed to SilverDial customers? See the transfer of ownership and the placement schedule for your build number.</p>
    ${state.storyPhase >= 5 ? `<button data-nav="${WIDEWORLD_ARCHIVE_URL}">${filed ? "FILED · REVIEW" : "OPEN CORPORATE ARCHIVE"} / WW-22.6</button>` : "<b>ARCHIVE CLOSED · reopens with the first public placement.</b>"}</article></section>
    <footer>WideWorld Community Accelerator build WW-22.6 · ${state.storyPhase >= 7 ? "gateway disconnected" : "public gateway active"}</footer></main>`;
}

function archivePage(state: GameState) {
  const has = (id: string) => state.infection.evidenceIds.includes(id);
  return `<main class="page wideworld-archive"><h1>ACQUISITION RECORD // SILVERDIAL NETWORK SERVICES</h1>
    <table><tr><th>1997</th><td>WideWorld Online acquires SilverDial’s bridge. The bridge makes a public copy of each Orbit page as a visitor opens it.</td></tr>
    <tr><th>1999</th><td>Community Accelerator build WW-22.6 places introductions over that copy while the original page loads.</td></tr></table>
    <h2>SALES MEMO 22.6 / reunion pilot</h2>
    <blockquote>One family order covers all nine categories. Leave the introduction in place after the page loads. If the owner calls to have it removed, transfer them to Subscriptions.</blockquote>
    <p><b>Charge to</b> the owner of the page underneath. Bill each address separately. The family has already paid for the photograph.</p>
    ${has("wideworld-acquisition") ? "<button data-casebook>ARCHIVED · CHECK CASE NOTES</button>" : '<button data-revival-evidence="wideworld-acquisition">ARCHIVE THIS RECORD</button>'}
    <button data-nav="${WIDEWORLD_URL}">Reunion directory</button>
    ${state.storyPhase === 5 && has("wideworld-acquisition") ? `<hr><p><b>Orbit copy / filed.</b> ${!has("accelerator-signature")
      ? `Does that build number turn up on the family’s order? <button data-nav="${RANDY_FIRST_URL}">Inspect page 441</button>`
      : `${has("silver-thread") ? "Mack has all three records. Compare the returns." : "Did the old bridge do this too? Ask the club who kept the complaints."} <button data-open="bbs">Call ByteForge via Orbit Terminal</button>`}</p>` : ""}
  </main>`;
}

const checkIns = [
  "BICKFORD FAMILY! Picnic moved to the little shelter behind the bowling alley. NO STAIRS. Bring a chair. Mother, I have yours. No dogs in the van, please. My eyes swell shut just sitting on a seat they’ve been on. If anybody knows how to make this page come up when my cousins type BICKFORD, write me. I already paid the man at the mall.",
  "MY HIGH SCORE? A SECOND QUARTER BEFORE THE FIRST ONE EVEN LANDS. Ask for the Bickford family rate at participating arcades.",
  "I TAKE MY BEST FRIEND EVERYWHERE! My dog rides up front in the van. That’s HIS seat! Apply for your very own family page below.",
  "LOW AND SLOW, BABY! Nobody gets left off my invitation list. Ask about a FREE personalized invitation for every grill in town.",
  "THE VAN HAS A HANDRAIL. THE PARK HAS A HANDRAIL. YOU DO THE MATH! Ask about our special rate for teams.",
  "I’VE BEEN A FAN SINCE THE BEGINNING! The last episode is my favorite. Let us help your fan club find its family.",
  "I REMEMBER WHEN THIS WAS ALL TREES! Get your class back together with our FREE reunion kit.",
  "I PLAY BOTH SIDES OF THE TAPE! Register your band for our FREE tour directory.",
  "THEY DON’T WANT YOU TO KNOW ABOUT THE FAMILY RATE! Tell us who’s missing from your group. We’ll find them."
];

// The BBS operators send the same captions and photos seen on the nine sites.
export function compareZoneReturns(selected: number | null, zones: Record<string, PageDefinition>) {
  const rows = RANDY_ZONE_PAGES.map((entry, index) => ({
    index, title: entry.title, zone: zones["web://orbitnet.local/zones/" + entry.zoneId]?.title.replace(" - OrbitNet Community Zone", "") ?? entry.zoneId
  })).sort((a, b) => a.zone.localeCompare(b.zone));
  const original = selected === 0;
  return `<section class="phase-transition-overlay phase-transition-prompt">
    <div class="zone-returns" role="dialog" aria-modal="true" aria-labelledby="returns-title">
      <header><b>BYTEFORGE / RETURN DESK</b> <span>9 of 9 • ORDER #441</span></header>
      <h1 id="returns-title">Which page gets us Randy on the phone?</h1>
      <p>MACK &gt; All nine say Bickford. Pick a picture to see where its reply line goes.</p>
      <div class="return-grid">${rows.map(({index, zone, title}) =>
        `<button data-zone-return="${index}" aria-pressed="${selected === index}">${zonePhoto(index)}
          <span><b>${zone}</b><br>${title}</span></button>`).join("")}</div>
      <article role="status">${selected === null
        ? "<b>LINE TEST / WAITING FOR SELECTION</b><p>His cousins want to know where to bring the chairs. Sales keeps trying to sell them a family page.</p>"
        : `<b>${original ? "ORIGINAL #441 → R. BICKFORD • BOWLING ALLEY" : "COPY OF #441 → P17 • WIDEWORLD SALES"}</b>
           <p>“${checkIns[selected]}”</p>
           <p>${original ? "MACK &gt; A shelter, directions and a chair for his mother. I can ring the desk and have him paged." : "MACK &gt; Same picture order, but the reply goes to a salesman. Try the notice with the picnic directions."}</p>`}</article>
      <footer><button data-phase-sleep ${original ? "" : "disabled"}>PAGE RANDY • WAIT OVERNIGHT</button>
        <button data-phase-reread>BACK TO ORBIT</button></footer>
    </div>
  </section>`;
}

function randyPage(index: number, state: GameState) {
  const topics = RANDY_ZONE_PAGES.map((page) => page.topic);
  const first = index === 0;
  const joined = state.flags.phase_five_transition_pending;
  const signed = state.infection.evidenceIds.includes("accelerator-signature");
  return `<main class="page randy-page"><marquee>BIG ${topics[index]} GUY CHECKING IN!!! ★ BIG ${topics[index]} GUY CHECKING IN!!!</marquee>
    <header>${zonePhoto(index)}<div><small>THE OFFICIAL HOME OF</small><h1>BIG RANDY BICKFORD</h1><p>MINIVAN OWNER · WEB CELEBRITY · TOPIC EXPERT</p></div></header>
    <section><h2>BIG ${topics[index]} GUY CHECKING IN!!!</h2><p>${checkIns[index]}</p>
    <small>${first ? "R. Bickford · Original entry #441 · 1 page" : "Community Accelerator · DERIVED FROM #441 · " + (index+1) + " of 9"}</small>
    ${state.storyPhase >= 7 ? `<p>${first ? "ORIGINAL #441 • Kept online by the club vote. Randy’s family still gets the replies." : "WideWorld copy • Frozen for the record. Sales line disconnected."} <button data-nav="web://byteforge.club/rollcall">Read Randy’s letter</button></p>` : ""}
    ${first && state.storyPhase === 4 ? joined
      ? `<p>✓ MEMBER #2. Mother, somebody found us!</p><button data-nav="web://home">Leave the page · step away for two days</button>`
      : `<p>My receipt says “ONE PORTRAIT / NINE INTRODUCTIONS.” I only gave him one picture. If you join, let me know what you see.</p><button data-randy-join>ADD RANDY TO MY ORBIT REUNION RING</button><small>Optional story · starts when you leave after joining. Or just visit again later.</small>`
      : signed ? "" : `<p><b>Orbit directory check</b> · The signature shows who sent the copies out. Does it match the name on the invitation?</p><button data-randy-signature>VIEW PAGE SIGNATURE</button>`}</section>
    ${state.storyPhase >= 5 && signed ? `<section><b>✓ SIGNATURE FILED · WW-22.6 / OBJECT P17</b><p>Original entry #441 · R. Bickford<br>Distributed by WideWorld · subject approval ________</p>
      <p>${state.infection.evidenceIds.includes("wideworld-acquisition") ? "The build number matches the billing memo." : "Look for this build in WideWorld’s corporate archive. Keep a copy of the billing terms."}</p>
      <button data-nav="${WIDEWORLD_URL}">Look up the distributor</button> <button data-casebook>Compare records</button>
      ${state.storyPhase === 5 && state.infection.evidenceIds.includes("wideworld-acquisition") ? '<button data-open="bbs">Call ByteForge</button>' : ""}</section>` : ""}
    ${state.storyPhase >= 5 ? `<section>${first ? `<button data-nav="${RANDY_ZONE_PAGES[2].url}">See the Pet Planet edition</button>` : `<button data-nav="${RANDY_FIRST_URL}">Compare original picnic notice</button>`}</section>` : ""}
    <aside>— BIG RANDY —<br>“IF THE TOPIC IS BIG, RANDY IS ALREADY THERE!”</aside></main>`;
}

const revivalPages: Record<string, PageDefinition> = {
  [BARNRAISERS_ZONE_URL]: { url: BARNRAISERS_ZONE_URL, title: "BarnRaisers", site: "revival", ownerId: "barnbeat_ben", summary: "A pro-Byte Barn remix and tape-trading ring.", listed: true, minimumPhase: 3, hubId: "zone-barnraisers", render: (state) => zonePage("barnraisers", state) },
  [BYTE_BARN_BITES_ZONE_URL]: { url: BYTE_BARN_BITES_ZONE_URL, title: "Byte Barn Bites!", site: "revival", ownerId: "safetypin_sid", summary: "An affectionate anti-Byte Barn criticism and remix ring.", listed: true, minimumPhase: 3, hubId: "zone-bytebarnbites", render: (state) => zonePage("bytebarnbites", state) },
  [WIDEWORLD_URL]: { url: WIDEWORLD_URL, title: "WideWorld Orbit Reunion Directory", site: "revival", ownerId: "wideworld_system", summary: "WideWorld's unsolicited regular-web compatibility directory.", listed: false, minimumPhase: 4, render: wideWorldPage },
  [WIDEWORLD_ARCHIVE_URL]: { url: WIDEWORLD_ARCHIVE_URL, title: "WideWorld Corporate Archive: SilverDial", site: "revival", ownerId: "wideworld_system", summary: "An acquisition archive for SilverDial bridge assets.", listed: false, minimumPhase: 5, render: archivePage },
  ...Object.fromEntries([...FEUD_MEMBERS.barnraisers.map((member) => [member.url, { url: member.url, title: member.title, site: "revival" as const, ownerId: member.ownerId, summary: member.blurb, listed: true, minimumPhase: 3 as const, hubId: "zone-barnraisers", commentsEnabled: true, render: (state: GameState) => memberPage(member, true, state) }]), ...FEUD_MEMBERS.bytebarnbites.map((member) => [member.url, { url: member.url, title: member.title, site: "revival" as const, ownerId: member.ownerId, summary: member.blurb, listed: true, minimumPhase: 3 as const, hubId: "zone-bytebarnbites", commentsEnabled: true, render: (state: GameState) => memberPage(member, false, state) }])]),
  ...Object.fromEntries(RANDY_ZONE_PAGES.map((entry, index) => [entry.url, { url: entry.url, title: `Big Randy: ${entry.title}`, site: "revival" as const, ownerId: "big_randy_payload", summary: `Big Randy's unsolicited ${entry.topic.toLowerCase()} fan page.`, listed: false, minimumPhase: (index === 0 ? 4 : 5) as 4 | 5, commentsEnabled: true, render: (state: GameState) => randyPage(index, state) }]))
};

export { revivalPages };
