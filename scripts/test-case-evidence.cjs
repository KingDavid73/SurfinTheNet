// Run after npm run build with electron scripts/test-case-evidence.cjs --mute-audio
const { app, BrowserWindow } = require("electron");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "orbit-evidence-")));
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

const reports = [
  {
    id: "morrow_five", unlock: "morrow_case_unlocked", url: "web://morrow-five.net/decoded",
    control: ".m5-return summary", focus: ".m5-road", correction: /Same power both runs/i,
    async check(js, opened) {
      const lights = await js(`Array.from(document.querySelectorAll(".m5-road span"),
        e => getComputedStyle(e).filter !== "none")`);
      assert.equal(lights.length, 14);
      assert.equal(lights.filter(Boolean).length, opened ? 13 : 2);
      const tally = await js("document.querySelector('.m5-return').innerText");
      assert.match(tally, opened ? /13 of 14 lit/ : /2 of 14 lit/);
      assert.doesNotMatch(tally, opened ? /2 of 14 lit/ : /13 of 14 lit/);
      assert.equal(lights[7], false, "House eight was dark when the truck passed");
    },
  },
  {
    id: "glass_lake", unlock: "glass_lake_case_unlocked", url: "web://glasslake-field.gov/report",
    control: ".ridge-radio input", focus: ".ridge-radio", correction: /They never hired her/i,
    async check(js, opened) {
      assert.deepEqual(await js(`[".ridge-live",".ridge-tape",".ridge-check"].map(
        s => document.querySelector(s).getClientRects().length > 0)`), [!opened, opened, opened]);
      if (opened) assert.match(await js("document.querySelector('.ridge-tape').innerText"), /GL-9.*Nell/s);
    },
  },
  {
    id: "quiet_county", unlock: "quiet_county_case_unlocked", url: "web://quiet-county.org/case",
    control: ".trestle-copy summary", focus: ".trestle-copy details", correction: /wrong about the van/i,
    async check(js, opened) {
      assert.equal(await js("document.querySelector('.trestle-copy details').open"), opened);
      assert.equal(await js("document.querySelector('.trestle-copy').innerText.includes('14 households / one call')"), opened);
    },
  },
];

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 860, height: 600, frame: false, show: false,
    webPreferences: { offscreen: true, backgroundThrottling: false },
  });
  const js = code => win.webContents.executeJavaScript(code);
  async function load() {
    await win.loadFile(path.join(root, "dist/index.html"), { query: { skipBoot: "1" } });
    await wait(500);
  }
  async function nav(url) {
    await js(`document.querySelector("#orbit-address").value = ${JSON.stringify(url)};
      document.querySelector(".address-form").requestSubmit()`);
    await wait(250);
  }
  const saved = () => js("JSON.parse(localStorage.getItem('surfin-save'))");
  const text = () => js("document.querySelector('.mystery-terminal').innerText");
  try {
    fs.mkdirSync(path.join(root, "artifacts"), { recursive: true });
    await load();
    await nav("web://home");
    const base = await saved();
    async function startWith(unlocked) {
      const state = structuredClone(base);
      state.storyPhase = 2;
      for (const report of unlocked) state.flags[report.unlock] = true;
      await js(`localStorage.setItem("surfin-save", ${JSON.stringify(JSON.stringify(state))})`);
      await load();
    }
    for (const report of reports) {
      await startWith([report]);
      await nav(report.url);
      assert.deepEqual((await saved()).discoveredMysteries, [report.id]);
      assert.doesNotMatch(await text(), report.correction);
      const toggle = () => js(`document.querySelector("${report.control}").click()`);
      await report.check(js, false);
      await toggle();
      await report.check(js, true);
      await js(`document.querySelector("${report.focus}").scrollIntoView({block: "center"})`);
      await wait(350);
      const image = await win.webContents.capturePage();
      fs.writeFileSync(path.join(root, "artifacts", "case-evidence-" + report.id + ".png"), image.toPNG());
      await toggle();
      await report.check(js, false);
    }
    // Read all three, then trigger comparison by visiting the archive, as in the game.
    await startWith(reports);
    for (const report of reports) await nav(report.url);
    assert(!(await saved()).flags.reports_compared);
    await nav("web://archive.orbitnet.local/labs/home");
    assert((await saved()).flags.reports_compared);
    await load();
    for (const report of reports) {
      await nav(report.url);
      assert.match(await text(), report.correction);
    }
    assert.equal((await saved()).storyPhase, 2);
    console.log("CASE_EVIDENCE_OK all three first reports, reversible exhibits, lab comparison and corrections after reload.");
    app.exit(0);
  } catch (error) {
    console.error(error);
    app.exit(1);
  }
});
