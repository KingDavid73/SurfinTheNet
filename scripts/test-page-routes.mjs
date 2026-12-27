import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { buildSync } from "esbuild";
import { BBS_EVIDENCE_IDS, PATCH_COMPONENTS, renderByteForge } from "../src/byteforge-bbs.ts";

// Render the authored pages without launching Electron or touching a player profile.
const bundle = buildSync({
  entryPoints: ["src/pages.ts"], write: false, bundle: true, format: "esm",
  define: { "import.meta.url": JSON.stringify(new URL("../src/pages.ts", import.meta.url).href) }
});
const { pages } = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].text).toString("base64"));
const edges = new Set();
const images = new Set();
const problems = new Set();
for (let storyPhase = 1; storyPhase <= 7; storyPhase++) {
  for (const unlocked of [false, true]) {
    const state = {
      storyPhase, flags: new Proxy({}, { get: () => unlocked }),
      downloads: [], guestbookEntries: [], visited: [],
      discoveredMysteries: unlocked ? ["morrow_five", "glass_lake", "quiet_county", "adaptive_index"] : [],
      infection: {
        discoveredRandyPages: storyPhase >= 5 ? Object.keys(pages).filter(url => url.includes("bigrandy")) : [],
        evidenceIds: [], invadedPersonalPages: [], level: 0
      }
    };
    for (const [url, page] of Object.entries(pages)) {
      if (page.minimumPhase > storyPhase) continue;
      const html = page.render(state);
      if (/\bundefined\b|Â·|Â²|�/.test(html)) problems.add(url + " has malformed text or markup");
      for (const [, dest] of html.matchAll(/data-(?:song-)?nav="([^"]+)"/g)) {
        edges.add(url + " -> " + dest);
        if (!pages[dest] || pages[dest].minimumPhase > storyPhase) problems.add(url + " -> " + dest);
      }
      for (const [, src] of html.matchAll(/<img[^>]*\bsrc="(file:[^"]+)"/g)) {
        if (!images.has(src) && !existsSync(new URL(src))) problems.add(url + " missing " + src);
        images.add(src);
      }
    }
  }
}
assert.deepEqual([...problems], []);

const bbs = { connected: true, selectedBoardId: "files", selectedThreadId: "patch-bay", replies: [], readThreadIds: [], downloadedFileIds: [] };
const infection = { evidenceIds: BBS_EVIDENCE_IDS, patchComponents: [] };
const flags = {};
const terminal = (storyPhase) => renderByteForge({ storyPhase, bbs, infection, flags });
assert.match(terminal(5), /RECORDS 3\/3/);
assert.match(terminal(6), /data-bbs-build disabled/);
infection.patchComponents = PATCH_COMPONENTS;
assert.match(terminal(6), /data-test-layer="layer"/);
assert.match(terminal(6), /data-bbs-build disabled/);
flags.randy_tested = true;
assert.doesNotMatch(terminal(6), /data-bbs-build disabled/);
infection.patchBuilt = true;
assert.match(terminal(6), /data-bbs-distribute disabled/);
infection.exposureReportPublished = true;
assert.doesNotMatch(terminal(6), /data-bbs-distribute disabled/);
infection.patchDistributed = true;
assert.match(terminal(6), /PATCH SENT/);
assert.doesNotMatch(terminal(7), /BRIDGE ALERT|PATCH SENT/);
console.log(Object.keys(pages).length, "pages,", edges.size, "navigation pairs,", images.size, "images and ByteForge status checked.");
