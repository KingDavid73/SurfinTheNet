import assert from "node:assert/strict";
import { buildSync } from "esbuild";

const bundle = buildSync({
  stdin: { contents: 'export { RANDY_FIRST_URL, RANDY_ZONE_PAGES } from "./orbit-revival"; export * from "./casebook"; export * from "./second-shift"; export * from "./side-b"; export * from "./investigations"; export * from "./aftermath"; export { pages } from "./pages";', resolveDir: "src" },
  bundle:true, write:false, format:"esm",
  define:{"import.meta.url":JSON.stringify(new URL("../src/pages.ts", import.meta.url).href)}
});
const { RANDY_FIRST_URL, RANDY_ZONE_PAGES, laterNotes, mix, board, ledger, workOrder, checkJack, sideBOpen, aligned, remainder, rollCall, desk, reel: schoolReel, paper, checkCall, notes, files, pages, checkInvestigation, correction, reportPage, porchAction, caseDebrief, consoleUrl } = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].text).toString("base64"));
const trial = "web://archive.orbitnet.local/labs/home";
const makeState = () => ({storyPhase:2, flags:{}, discoveredMysteries:[], visited:[], pageComments:[]});
const cases = Object.keys(files);
const opening = { ...makeState(), storyPhase: 1 };
const blackFile = "web://raven.web/vault";
assert.doesNotMatch(notes(opening), /0614|June 14|continuity host|\/admin\/continuity/i);
opening.visited.push(blackFile);
assert.match(notes(opening), /guestbook/);
assert.doesNotMatch(notes(opening), /legacy\.orbitos/);
opening.flags.darkraven_vault_unlocked = true;
assert.match(notes(opening), /entry 042/);
assert.doesNotMatch(notes(opening), /continuity host/i);
assert.equal(pages[consoleUrl].minimumPhase, 3);

// An owner can identify a witness before the player has found the document.
// A direct return to the document is earned by finding it independently.
for (const file of Object.values(files)) {
  const start = makeState();
  const witnessUrl = file.sources[1][0];
  const board = () => pages[file.board].render(start);
  assert.match(board(), /LOCKED/);
  assert.match(board(), /data-case-replies/);
  assert(!board().includes(witnessUrl));
  assert(!pages[witnessUrl].render(start).includes(file.terminal));
  start.visited.push(file.board);
  assert(notes(start).includes(file.terminal));
  assert(!notes(start).includes(witnessUrl));
  assert(pages[witnessUrl].render(start).includes(file.terminal));
  start.visited.push(witnessUrl);
  assert(board().includes(witnessUrl));
}
const fresh = makeState();
const glass = files.glass_lake, county = files.quiet_county;
const weather = pages[glass.sources[0][0]].render(fresh);
const slips = pages[county.sources[0][0]].render(fresh);
const tray = pages[county.sources[2][0]].render(fresh);
const tracings = [...weather.matchAll(/<details[^>]*>\s*<summary>(.*?)<\/summary>(.*?)<\/details>/gs)];
assert.equal(tracings.length, 3);
const originals = tracings.filter(([, , back]) => back.includes(glass.sources[1][0]));
assert.equal(originals.length, 1);
assert.match(originals[0][1], /One above a pair/);
assert.doesNotMatch(weather, /09\/12\/94/);
assert.match(slips, /quiet-file-slip[\s\S]*sheet 02[\s\S]*foldedwire.net\/cabinet/);
assert.match(tray, /class="filing-slip"[\s\S]*?Sheet 02[\s\S]*?lake-knocker/);
assert.doesNotMatch(tray, /PROJECT TRESTLE/);
for (const file of [glass, county]) {
  const [source, document] = file.sources;
  assert(pages[file.board].render(fresh).includes(source[0]));
  const original = pages[document[0]].render({...fresh, visited:[source[0]]});
  assert(original.includes(file.terminal));
  assert.doesNotMatch(original, /<details class="oddity-breadcrumb"/);
}
for (const file of Object.values(files)) {
  for (const url of [file.board, file.terminal, ...file.sources.map(([url]) => url)]) assert.ok(pages[url], url);
  assert.equal(file.options.filter(([,objection]) => !objection).length, 1);
}
function submit(id, answers, visited = []) {
  const data = new FormData();
  for (const [key, value] of Object.entries(answers)) data.set(key,value);
  return checkInvestigation(id,data,{visited});
}
const reel = {take1:"on",take7:"on",take12:"on",answer:"00417"};
assert.equal(submit("morrow_five",reel),"");
assert.match(submit("morrow_five",{...reel,take10:"on"}),/silent/);
assert.match(submit("morrow_five",{...reel,answer:"417"}),/zeroes/);
const times = {van:"ridge",lights:"20:31",first:"20:36",echo:"20:41"};
const sources = id => files[id].sources.map(([url]) => url);
assert.match(submit("glass_lake",times),/station log/);
assert.match(submit("glass_lake",{...times,van:"east"},sources("glass_lake")),/envelope/);
assert.equal(submit("glass_lake",times,sources("glass_lake")),"");
const claim = {claim:"sign",proof:"deed",finding:"trust"};
assert.match(submit("quiet_county",{...claim,proof:"scan"},sources("quiet_county")),/copied/);
assert.equal(submit("quiet_county",claim,sources("quiet_county")),"");
assert.equal(cases.map(id => files[id].fragment).join(""),trial);
const permutations = xs => xs.length ? xs.flatMap(x => permutations(xs.filter(y => y !== x)).map(tail => [x,...tail])) : [[]];
for (const order of permutations(cases)) {
  const state = makeState();
  for (const [i, id] of order.entries()) {
    const file = files[id];
    state.visited.push(file.board);
    assert(!notes(state).includes(file.finding));
    assert(!notes(state).includes("data-reconstruct"));
    assert(!pages[trial].render(state).includes("Nell Dwyer"));
    assert.equal(caseDebrief(state,id),"");
    state.discoveredMysteries.push(id);
    assert(caseDebrief(state,id).includes((i+1) + " of 3"));
    assert(notes(state).includes(file.finding));
    if (i === 1) {
      const missing = order[2];
      const comparison = {morrow_five:/paid announcer/,glass_lake:/trace that reel/,quiet_county:/better reception/};
      assert.match(notes(state),comparison[missing]);
      assert.match(caseDebrief(state,id), comparison[missing]);
    }
  }
  assert(notes(state).includes("data-reconstruct"));
  assert(pages[trial].render(state).includes("better reception"));
  assert(!notes(state).includes("data-radio"));
}
const state = makeState();
state.storyPhase = 3;
state.pageComments.push({ id: "migration-legacy-orbit_mechanic", ownerId: "orbit_mechanic", pageUrl: "web://bytebarn.com/home" });
assert.match(notes(state), /Check replies at bytebarn\.com/);
assert.doesNotMatch(notes(state), /<code>(STAY|ON|LINE)<\/code>/);
state.flags.legacy_page_seen_nora_lamp = true;
assert.match(notes(state), /<code>ON<\/code>/);
assert.doesNotMatch(notes(state), /<code>(STAY|LINE)<\/code>/);
state.flags.continuity_console_unlocked = true;
assert.match(pages[consoleUrl].render(state), /full file circulated/);
state.flags.raven_notes_only = true;
assert.match(pages[consoleUrl].render(state), /Anonymous field notes/);
assert.doesNotMatch(pages[consoleUrl].render(state), /full file circulated|REMOTE COPY RECOVERED/);
state.flags.line_test = true;
assert.match(pages[consoleUrl].render(state), /REMOTE COPY RECOVERED/);
state.storyPhase = 4;
assert.doesNotMatch(notes(state), /data-radio/);
assert.match(pages[consoleUrl].render(state), /data-copy-order/);
state.flags.poll_order_copied = true;
assert.match(notes(state), /data-radio/);
assert.doesNotMatch(correction(state), /THE END/);
assert.match(reportPage.render(state), /7 replies/);
assert.match(porchAction(state), /data-relay-dot/);
state.flags.radio_correction = true;
const replay = correction(state);
assert.match(replay, /Frank, if you just turned us on[\s\S]*THE END/);
state.flags.nell_called = true;
assert.equal(correction(state),replay);
state.flags.broadcast_nell = true;
assert.match(correction(state), /Dot, I got your message/);
assert.doesNotMatch(notes(state), /data-radio/);
// A discovered address is not proof the player read both notices.
const petNotice = RANDY_ZONE_PAGES.find(page => page.zoneId === "petplanet").url;
const reunion = { ...makeState(), storyPhase:5, infection:{
  discoveredRandyPages:[RANDY_FIRST_URL, petNotice], evidenceIds:[], patchComponents:[]
}};
for (const visited of [[], [RANDY_FIRST_URL], [petNotice]]) {
  reunion.visited = visited;
  assert.doesNotMatch(laterNotes(reunion), /dog in the van/);
  assert.match(laterNotes(reunion), /Need a lead\?[\s\S]+<details><summary>Where exactly\?/);
}
reunion.visited = [petNotice, RANDY_FIRST_URL];
assert.match(pages[RANDY_FIRST_URL].render(reunion), /No dogs in the van/);
assert.match(pages[petNotice].render(reunion), /dog rides up front in the van/);
assert.match(laterNotes(reunion), /dog in the van/);
reunion.storyPhase = 6;
reunion.infection.patchComponents.push("BRIDGE22.CHK");
const repair = laterNotes(reunion);
assert.doesNotMatch(repair.split("<details>")[0], /Computer Help|Patch Bay|SilverDial complaint/);
assert.match(repair, /Where exactly\?[\s\S]+Computer Help/);

// A phase-seven save from before The Spare Desk has no new story flags.
const old = {...makeState(), storyPhase:7, infection:{cleanupComplete:true}};
assert(notes(old).includes(rollCall));
assert.match(pages[rollCall].render(old), /data-start-shift/);
assert(!notes(old).includes(desk));
old.flags.shift_started = true;
assert.match(pages[desk].render(old), /dream eater guy/);
old.flags.raven_notes_only = true;
assert.match(pages[desk].render(old), /kept my name/);
old.visited.push(paper);
assert.doesNotMatch(pages[desk].render(old), /data-shift-proof/);
old.visited.push(schoolReel);
assert.match(pages[desk].render(old), /data-shift-proof/);
for (const call of ["bus","kid","teacher"]) {
  for (const proof of ["box","dream","log"]) {
    const data = new FormData();
    data.set("call", call);
    data.set("proof", proof);
    assert.equal(checkCall(data) === "", call === "kid" && proof === "log");
  }
}
assert(!sideBOpen(old,mix));
old.flags.shift_answered = true;
assert(sideBOpen(old,mix));
assert(!sideBOpen(old,board));
assert(notes(old).includes(mix));
assert.deepEqual([0,1,2,3,4].filter(aligned),[3]);
assert.deepEqual(remainder(3).filter(Boolean),["long","long","short"]);
old.flags.shift_aligned = true;
assert(sideBOpen(old,board));
assert(sideBOpen(old,workOrder));
assert.match(checkJack(old,"31"),/orders/);
old.visited.push(workOrder);
for (const row of "123") for (const col of "123") {
  assert.equal(!checkJack(old,row+col),row+col==="31");
}
assert(!sideBOpen(old,ledger));
old.flags.shift_routed = true;
assert(sideBOpen(old,ledger));
assert.doesNotMatch(pages[ledger].render(old),/1964/);
old.flags.shift_closed = true;
for(const spoke of [true,false]) {
  old.flags.shift_spoke = spoke;
  const ending = pages[ledger].render(old);
  assert.match(ending,/END OF SIDE B/);
  assert.doesNotMatch(ending,/data-bedtime/);
  assert.equal(ending.includes("other one"),spoke);
  assert.equal(ending.includes("[no reply]"),!spoke);
}
assert.match(pages[desk].render(old), /END OF SIDE A/);
assert.doesNotMatch(pages[desk].render(old), /data-shift-proof/);
old.infection.evidenceIds = ["accelerator-signature","wideworld-acquisition","silver-thread"];
assert.match(pages[RANDY_FIRST_URL].render(old), /ORIGINAL #441 • Kept online/);
assert.doesNotMatch(pages[RANDY_FIRST_URL].render(old), /Frozen for the record/i);
assert.match(pages[petNotice].render(old), /WideWorld copy • Frozen for the record/);
old.flags.es_solved = true;
assert.match(laterNotes(old), /NEW • Order slip/);
old.flags.es_order_seen = true;
assert.doesNotMatch(laterNotes(old), /NEW • Order slip/);
assert.match(laterNotes(old), /Room 31 order/);
console.log("CASEBOOK_OK all six report orders, gates, evidence, both privacy choices, broadcast, Randy hints and school packet.");

