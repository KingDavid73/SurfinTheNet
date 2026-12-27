const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "calendar-")));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1024,
    height: 720,
    show: false,
    webPreferences: { offscreen: true, backgroundThrottling: false },
  });
  const js = (code) => win.webContents.executeJavaScript(code);
  const load = async () => {
    await win.loadFile(path.join(root, "dist/index.html"), { query: { skipBoot: "1" } });
    await wait(600);
  };
  const click = async (selector) => {
    assert(
      await js(
        `(() => {const b = document.querySelector(${JSON.stringify(selector)}); if (!b) return false; b.click(); return true;})()`,
      ),
      selector,
    );
    await wait(200);
  };
  try {
    const snap = async (name) =>
      fs.writeFileSync(
        path.join(root, "artifacts", "calendar-" + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );
    const body = () => js("document.body.innerText");
    const saved = () => js('JSON.parse(localStorage.getItem("surfin-save"))');
    const seed = async (time) => {
      const state = {
        version: 18,
        playerName: "Reader",
        storyPhase: 7,
        gameTime: time,
        phaseReachedAt: { 2: "1999-11-07T07:00:00", 4: "1999-11-09T07:00:00" },
        flags: { radio_correction: true },
        infection: { cleanupComplete: true, level: 0 },
      };
      await js(`localStorage.setItem("surfin-save", JSON.stringify(${JSON.stringify(state)}))`);
      await load();
    };
    await load();
    await click(".nap-key");
    await wait(700);
    await snap("sleep");
    assert.match(await js('document.querySelector("[data-sleep-hours=morning]").innerText'), /4 new posts/);
    assert.match(await body(), /Golden Mouse results/);
    assert(!(await js('!!document.querySelector("[data-sleep-hours^=calendar]")')));
    await click('[data-calendar-open="mouse"]');
    await snap("vote");
    await click('[data-read-post="mouse-199911031700"]');
    assert(await js('!!document.querySelector(".dryer-gif")'));
    await click('[data-nav$="/calendar/mouse"]');
    await click('[data-ballot="scanner"]');
    assert((await saved()).flags.calendar_scanner);
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1700);
    assert.match((await saved()).gameTime, /1999-11-04T07:00/);
    await snap("wake");
    await click('.toast [data-calendar-open="wake"]');
    assert(await js('document.querySelectorAll(".date-list button").length>0'));
    await click(".date-list button");
    await load();
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1700);
    assert.match((await saved()).gameTime, /1999-11-05T07:00/);
    assert((await saved()).flags.calendar_scanner);
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1700);
    await click('.toast [data-calendar-open="wake"]');
    await click('[data-read-post="mouse-199911052100"]');
    assert.match(await body(), /Juniper takes it/);
    await click('[data-nav$="/calendar/mouse"]');
    await click('[data-read-post="mouse-199911031814"]');
    assert(await js('!!document.querySelector(".mouse-award")'));
    await seed("1999-12-26T04:00:00");
    await click(".nap-key");
    await click("[data-sleep-hours^=calendar]");
    await wait(1800);
    assert.match((await saved()).gameTime, /1999-12-31T12:00/);
    await click(".nap-key");
    await click('[data-calendar-open="midnight"]');
    await click('[data-ballot="train"]');
    await click(".nap-key");
    await click('[data-sleep-hours="morning"]');
    await wait(1800);
    await click('.toast [data-calendar-open="wake"]');
    await click('[data-read-post="midnight-200001010001"]');
    assert.match(await body(), /Same train/);
    console.log("CALENDAR_OK taskbar, ballots, sleep, digest, navigation, ribbon, save, event jump and Y2K");
    app.exit(0);
  } catch (err) {
    console.error(err.message.slice(0, 400), err.stack.slice(-240));
    app.exit(1);
  }
});
