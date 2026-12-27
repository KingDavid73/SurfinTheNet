import type { GameState } from "./types";

export const BBS_DIAL_NUMBER = "555-0144";
export const BBS_EVIDENCE_IDS = ["silver-thread", "accelerator-signature", "wideworld-acquisition"] as const;
export const PATCH_COMPONENTS = ["BRIDGE22.CHK", "OBJECTMAP.DAT", "C9CLEAN.IDX"] as const;

type Post = { author: string; date: string; body: string };
type Thread = { id: string; board: string; subject: string; minimumPhase?: number; posts: Post[] };
export const BBS_BOARDS = [
  ["general", "General Chatter"], ["classifieds", "Local Classifieds"], ["help", "Computer Help"],
  ["music", "Music and Tape Trades"], ["oldtimers", "Orbit Old-Timers"], ["files", "Files and Shareware"],
  ["mail", "Private Mail"], ["sysop", "Sysop Notices"]
] as const;

export const BBS_THREADS: Thread[] = [
  { id: "welcome", board: "general", subject: "WELCOME TO BYTEFORGE // READ FIRST", posts: [{ author: "SYSOP_MACK", date: "08/14/95", body: "ByteForge is a local computer club board. Be decent, label files, and do not call twice at once." }] },
  { id: "classified-modem", board: "classifieds", subject: "FS: 14.4 modem, makes confident noises", posts: [{ author: "NORTHLAKE_JO", date: "10/22/99", body: "$18 or trade for two blank tapes. Includes cable that fits at least one computer." }] },
  { id: "help-line-noise", board: "help", subject: "Line noise at 11:17 every night", posts: [{ author: "MODEM_MARLA", date: "10/29/99", body: "Not supernatural. The grain elevator fax machine calls its supplier at 11:17. Move your cable away from the wall transformer." }] },
  { id: "shareware-pack", board: "files", subject: "BYTEFORGE ANSI + MODEM SOUND PACK", posts: [{ author: "SYSOP_MACK", date: "11/01/99", body: "Two harmless souvenirs: the ByteForge login ANSI and a text transcription of our least pleasant dial tone. Archive copies only." }] },
  { id: "private-welcome", board: "mail", subject: "PRIVATE: welcome, new caller", posts: [{ author: "SYSOP_MACK", date: "11/03/99", body: "Your account is local to ByteForge. Nothing posted here is copied to the Orbit web bridge. Reply if the menus are confusing." }] },
  { id: "tape-tree", board: "music", subject: "BYTE BARN COVER DUB TREE", minimumPhase: 3, posts: [{ author: "BARNBEAT_BEN", date: "11/11/99", body: "Post what you have and what generation the tape is. Please stop writing MASTER on third-generation dubs." }, { author: "SAFETYPIN_SID", date: "11/11/99", body: "Requesting the version without the choir. For criticism." }] },
  { id: "carbon", board: "classifieds", subject: "WANTED · BLUE CARBON PAPER", posts: [{ author: "SYSOP_MACK", date: "10/30/99", body: "Will trade one keyboard for two boxes. When a customer says I gave him back the wrong machine I show him the drawing I made of the coffee stain when he brought it in. He keeps the white copy. I keep the blue." }] },
  { id: "silver-bridge-1996", board: "oldtimers", subject: "SILVERDIAL ORBIT BRIDGE IS REPLACING PAGE OBJECTS", minimumPhase: 5, posts: [{ author: "BRIDGEPATCH_PAULA", date: "02/17/96", body: "That little WAIT box is mine. It kept folks from hanging up before the photos came in. SilverDial asked if we could put a picture in it. I said sure, just take the box down once the real picture loads. Try opening Neil’s mum’s page through Bridge 1.6 and see what never goes away." }, { author: "PAGEKEEPER_NEIL", date: "02/18/96", body: "Mum’s quilting page is the one with a used Buick parked across the pattern. I went over with the backup disk. Byte for byte, the page source is intact. I plugged the same disk in at home. No car. The bridge is laying it over the top. I’ve attached BRIDGE22.CHK so you can tell which bits came from SilverDial." }] },
  { id: "randy-signature", board: "help", subject: "WW-22.6 SIGNATURE MATCH // NEED CLEAN OBJECT MAP", minimumPhase: 5, posts: [{ author: "BRIDGEPATCH_PAULA", date: "LIVE", body: "I’m looking at my old WAIT box. They put a man in it. The box still carries the SilverDial stamp under WideWorld’s. I’ll release the map once Mack has all three records. Last time we fixed this quietly. Guess who got blamed?" }, { author: "PAGEKEEPER_NEIL", date: "LIVE", body: "C9 kept a list of everything that belonged on each page. Use the list and Paula’s map with the checker I attached to my old complaint. We can bench-test it on a pair of printouts. Nobody touches the originals." }] },
  { id: "patch-bay", board: "files", subject: "PATCH BAY // ORBITFIX.PAK", minimumPhase: 6, posts: [{ author: "SYSOP_MACK", date: "LIVE", body: "The Patch Bay combines BRIDGE22.CHK + OBJECTMAP.DAT + C9CLEAN.IDX. Publish your evidence report before distribution so the gateway cannot quietly switch back on." }] },
  { id: "aftercare", board: "sysop", subject: "ORBIT MAINTENANCE PROGRAM", minimumPhase: 7, posts: [{ author: "SYSOP_MACK", date: "AFTER REPAIR", body: "Paula gets the early shift. Neil and I take turns after supper. Changes go in the book, with a name and a way to undo them. C9 can keep copies. It can’t vote or write letters. There’s a copy of the vote on our club page." }] }
];

const esc = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function renderByteForge(state: GameState) {
  const bbs = state.bbs;
  const has = (id: string) => state.infection.evidenceIds.includes(id);
  const evidenceReady = BBS_EVIDENCE_IDS.every(has);
  const allParts = PATCH_COMPONENTS.every((part) => state.infection.patchComponents.includes(part));
  const job = state.storyPhase === 5 ? (
    evidenceReady ? "All records in. Call the zone operators below."
    : !has("silver-thread") ? "Neil filed a complaint about the bridge back in ’96. Who here keeps the old messages?"
    : !has("accelerator-signature") ? "We need a record of who signed the extra introductions. Check the small print on Orbit."
    : "Can WideWorld charge the owner? I need the terms for this build. Check the company archive."
  ) : state.storyPhase === 6 ? (
    state.infection.patchDistributed ? "PATCH SENT · Compare the final return below."
    : !state.infection.patchComponents.includes("BRIDGE22.CHK") ? "Neil’s old post has the checker. Get that before the test."
    : !allParts ? "Paula posted her attachments in Computer Help. Bring the set to Mack’s workbench."
    : !state.flags.randy_tested ? "Patch Bay ready · What’s different about the library’s printout of Dot’s recipe?"
    : !state.infection.patchBuilt ? "Preview clean. Build ORBITFIX.PAK in Files and Shareware / Patch Bay."
    : !state.infection.exposureReportPublished ? "Patch Bay · Publish the report before you send the fix. Give owners a record of who billed them."
    : "Patch Bay · Distribute the patch, then call for the last return."
  ) : "";
  if (!bbs.connected) return `<div class="bbs-terminal bbs-dial"><pre>ORBIT TERMINAL v2.2\nNO CARRIER\n\nBYTEFORGE COMPUTER CLUB BBS\nDIAL: ${BBS_DIAL_NUMBER}</pre><button data-bbs-dial>DIAL BYTEFORGE</button><small>Separate dial-up route · web bridge not required</small>
    ${job ? "<p>CLUB NOTICE · Dial for the bridge investigation and repair desk.</p>" : ""}</div>`;
  const selectedBoard = BBS_BOARDS.some(([id]) => id === bbs.selectedBoardId) ? bbs.selectedBoardId : "general";
  const threadIsVisible = (thread: Thread) => (thread.minimumPhase ?? 1) <= state.storyPhase && (thread.id !== "randy-signature" || state.infection.evidenceIds.includes("accelerator-signature"));
  const visibleThreads = BBS_THREADS.filter((thread) => thread.board === selectedBoard && threadIsVisible(thread));
  const thread = bbs.selectedThreadId ? BBS_THREADS.find((candidate) => candidate.id === bbs.selectedThreadId && threadIsVisible(candidate)) : undefined;
  const saved = (file: string) => state.bbs.downloadedFileIds.includes(file);
  const savePart = (file: string) => saved(file)
    ? `<span>[SAVED] ${file}</span>`
    : `<button data-bbs-component="${file}">SAVE ${file}</button>`;
  const alert = !!job;
  const progress = alert ? `<p role="status">RECORDS ${BBS_EVIDENCE_IDS.filter(has).length}/3 · ${job}</p>
    ${state.storyPhase === 5 && evidenceReady ? '<button data-wave>Compare all nine zone returns ›</button>' : ""}
    ${state.storyPhase === 6 && state.infection.patchDistributed ? '<button data-wave>Check the last page and sign off ›</button>' : ""}` : "";
  const dryRun = allParts && !state.infection.patchBuilt && !state.flags.randy_tested
    ? `<section class="rb-test"><b>DRY RUN / Dot’s recipe card</b>
      <p>MACK &gt; Compare my blue copy to what the library gets. Which item should the bridge stop displaying? Nothing you try here touches the original.</p>
      <pre>ORBIT COPY   D8  lemon squares · bake at 350\n             R4  Randy’s reply · leave me two\nLIBRARY      D8  lemon squares · bake at 350\n             R4  Randy’s reply · leave me two\n             P17 reunion ad · layer WW-22.6</pre>
      <button data-test-layer="name">Filter Randy’s name</button><button data-test-layer="page">Roll back D8</button><button data-test-layer="layer">Disconnect P17</button><p role="status"></p></section>` : "";
  const tools = thread?.id === "silver-bridge-1996" ? saved("BRIDGE22.CHK") ? "<p>[ARCHIVED] BRIDGE22.CHK saved in My Files.</p>" : `<button data-bbs-evidence="silver-thread">ARCHIVE THREAD + DOWNLOAD BRIDGE22.CHK</button>`
    : thread?.id === "randy-signature" ? evidenceReady
      ? `<p>${savePart("OBJECTMAP.DAT")} ${savePart("C9CLEAN.IDX")}</p>`
      : "<p>[2 FILES ON HOLD] Paula needs three records. Archive the Old-Timers complaint and WideWorld’s billing memo alongside the signature.</p>"
    : selectedBoard === "help" && !thread && state.storyPhase === 5 && !has("accelerator-signature")
      ? "<p>[RESTRICTED] To see Paula’s copy of the bridge code, bring the page signature from a Randy listing.</p>"
    : selectedBoard === "files" && !thread && state.storyPhase === 5
      ? "<p>[PATCH BAY CLOSED] Mack needs the records and a call to all nine operators before he can test the repair.</p>"
    : thread?.id === "patch-bay" ? `<div class="bbs-patch-bay">${dryRun}${state.flags.randy_tested ? "<p>PREVIEW OK · Both copies agree. Dot’s recipe and Randy’s reply survive.</p>" : ""}<b>COMPONENTS: ${PATCH_COMPONENTS.map((part) => `${state.infection.patchComponents.includes(part) ? "[X]" : "[ ]"} ${part}`).join(" · ")}</b><button data-bbs-build ${allParts && state.flags.randy_tested && !state.infection.patchBuilt ? "" : "disabled"}>${state.infection.patchBuilt ? "[BUILT] ORBITFIX.PAK" : "BUILD ORBITFIX.PAK"}</button><p>REPORT / SilverDial could cover an intact page in 1996. WideWorld bought the bridge in 1997. Its WW-22.6 stamp is on the extra panel. Their sales memo says to bill the owner to take it off.</p><button data-bbs-publish ${evidenceReady && !state.infection.exposureReportPublished ? "" : "disabled"}>${state.infection.exposureReportPublished ? "[PUBLISHED] EVIDENCE REPORT" : "PUBLISH EVIDENCE REPORT"}</button><button data-bbs-distribute ${state.infection.patchBuilt && state.infection.exposureReportPublished && !state.infection.patchDistributed ? "" : "disabled"}>${state.infection.patchDistributed ? "[DISTRIBUTED] PATCH" : "DISTRIBUTE PATCH"}</button>${state.storyPhase === 6 && state.infection.patchDistributed ? "<button data-wave>Call Mack for the final return</button>" : ""}</div>`
    : thread?.id === "shareware-pack" ? `<button data-bbs-file="BYTEFORGE.ANS">DOWNLOAD BYTEFORGE.ANS</button><button data-bbs-file="DIALTONE.TXT">DOWNLOAD DIALTONE.TXT</button>` : "";
  return `<div class="bbs-terminal"><header>BYTEFORGE BBS // ${BBS_DIAL_NUMBER} // ${alert ? "BRIDGE ALERT" : "1 CALLER"}</header>${progress}<div class="bbs-columns"><nav>${BBS_BOARDS.map(([id, label]) => `<button data-bbs-board="${id}" class="${id === selectedBoard ? "active" : ""}">${label}</button>`).join("")}<button data-bbs-hangup>Hang Up</button></nav><main>${thread ? `<button data-bbs-board="${thread.board}">← THREAD LIST</button><h2>${esc(thread.subject)}</h2>${thread.posts.map((post) => `<article><b>${esc(post.author)}</b><time>${post.date}</time><p>${esc(post.body)}</p></article>`).join("")}${bbs.replies.filter((reply) => reply.threadId === thread.id).map((reply) => `<article class="player"><b>YOU</b><time>${esc(reply.createdAt.slice(0, 10))}</time><p>${esc(reply.text)}</p></article>`).join("")}${tools}<form data-bbs-reply="${thread.id}"><textarea name="reply" maxlength="500" placeholder="${thread.board === "mail" ? "Reply to the sysop..." : "Write a public reply..."}"></textarea><button>POST REPLY</button></form>` : `<h2>${BBS_BOARDS.find(([id]) => id === selectedBoard)?.[1]}</h2>${visibleThreads.map((item) => `<button class="bbs-thread ${bbs.readThreadIds.includes(item.id) ? "read" : ""}" data-bbs-thread="${item.id}"><span>${bbs.readThreadIds.includes(item.id) ? " " : "*"}</span><b>${esc(item.subject)}</b><small>${item.posts.length + bbs.replies.filter(reply => reply.threadId === item.id).length} msg</small></button>`).join("") || "<p>NO MESSAGES IN THIS AREA.</p>"}${tools}`}</main></div></div>`;
}
