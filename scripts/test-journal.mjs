import assert from "node:assert/strict";
import { normalizeJournal, journalView, recordVisit, recordCase, remember } from "../src/journal.ts";

const state = {
  journal: normalizeJournal(undefined), gameTime: "1999-11-03T21:00:00",
  flags: {}, discoveredMysteries: []
};
const visit = url => recordVisit(state, { url });
const conclusion = "web://raven.web/vault/conclusion";
const findings = "web://archive.orbitnet.local/labs/findings";
visit(conclusion);
visit(findings);
assert.equal(state.journal.length, 0, "Guessed locked addresses must never produce journal spoilers");
visit("web://rainbow.gdn/modem");
visit("web://rainbow.gdn/modem");
recordVisit(state, { commentsEnabled: true, url: "web://test/home", ownerId: "quarter_queen" });
assert.equal(state.journal.length, 2);
state.flags.darkraven_conclusion_unlocked = true;
visit(conclusion);
state.gameTime = "1999-11-07T07:00:00";
recordCase(state, "morrow_five");
state.discoveredMysteries = ["adaptive_index"];
visit(findings);
remember(state, "test", "Another modem");
const loaded = normalizeJournal([null, ...state.journal, ...state.journal, {id:"bad", text:"", at:"invalid"}]);
assert.equal(loaded.length, 6);
const today = journalView(loaded, "", "");
assert.equal(today.visible.length, 3);
assert.equal(today.previous, "1999-11-03");
assert.equal(journalView(loaded, today.previous, "").next, "1999-11-07");
assert.equal(journalView(loaded, "", " MoDeM ").visible.length, 2);
assert.equal(journalView(loaded, "", "no such entry").visible.length, 0);
assert.equal(journalView([], "", "").visible.length, 0);
console.log("JOURNAL_OK: locked pages, deduplication, old saves, stories, dates and full-text search.");
