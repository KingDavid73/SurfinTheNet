const { app, BrowserWindow } = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "tomorrow-")));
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
    const sample = process.env.RETURNS_SAMPLE || "rain";
    const snap = async (name) =>
      fs.writeFileSync(
        path.join(root, "artifacts", "tomorrow-" + (sample === "rain" ? "" : sample + "-") + name + ".png"),
        (await win.webContents.capturePage()).toPNG(),
      );
    const body = () => js("document.body.innerText");
    const saved = () => js('JSON.parse(localStorage.getItem("surfin-save"))');

    const nav = async (url) => {
      await js(
        `document.querySelector('#orbit-address').value=${JSON.stringify(url)};document.querySelector('.address-form').requestSubmit()`,
      );
      await wait(400);
    };
    const go = (suffix) => click('[data-nav$="' + suffix + '"]');

    const select = async (sel, value) =>
      js(
        `(()=>{const el=document.querySelector('${sel}');el.value='${value}';el.dispatchEvent(new Event("change",{bubbles:true}));})()`,
      );
    const capture = async (name, sel) => {
      if (sel) await js(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
      await wait(600);
      await snap(name);
    };

    fs.mkdirSync(path.join(root, "artifacts"), { recursive: true });
    await load();
    const base = "web://junior.freeport.net/~directory/";
    await nav(base + "carbon.htm");
    assert.doesNotMatch(await body(), /Field trial 95/i);
    await nav("web://raven.web/files");
    await go("night.htm");
    await capture("letter");
    await go("walk.htm");
    await capture("mall", ".tm-scene");
    await go("court.htm");
    await capture("clock", ".tm-scene");
    await click("[data-clockface]");
    await go("down.htm");
    await click("[data-mirror]");
    await select("[name=hour]", "10");
    await select("[name=minute]", "10");
    await click("[data-set-clock] button");
    assert.match(await body(), /above the tables/);
    await select("[name=hour]", "1");
    await select("[name=minute]", "50");
    await click("[data-set-clock] button");
    await capture("counter", ".tm-scene");
    await click("[data-chime]");
    await click(`[data-return=${sample}]`);
    assert((await saved()).flags["returns_" + sample]);
    await nav(base + "tester.htm");
    assert.doesNotMatch(await body(), /READ BLOCK/);
    const nap = async () => {
      await click('[data-sleep-hours="morning"]');
      await wait(1900);
      await click('.desktop-icons [data-open="mail"]');
    };
    await load();
    await click(".nap-key");
    assert.match(await body(), /Northbridge receipt/);
    await nap();
    await click("[data-direct-mail=returns-slip]");
    await click('[data-mail-page$="tester.htm"]');
    await capture("log");
    await click("[data-event='3']");
    await click("[data-block] button");
    assert.match(await body(), /Same tune/);
    await click(sample === "rain" ? "[data-event='1']" : "[data-event='2']");
    await click("[data-block] button");
    assert.match(await body(), /different tune/);
    await click(sample === "rain" ? "[data-event='2']" : "[data-event='1']");
    await click("[data-block] button");
    assert.match(await body(), /95-03/);
    await click("[data-tell-raven]");
    await nav(base + "postscript.htm");
    assert.doesNotMatch(await body(), /Local News/i);
    const sent = await saved();
    const due = new Date(sent.directMessages.find((m) => m.id === "returns-in").availableAt);
    assert(due > new Date(sent.gameTime));
    for (let mornings = 0; mornings < 3 && new Date((await saved()).gameTime) < due; mornings++) {
      await click(".nap-key");
      await nap();
    }
    await click("[data-direct-mail=returns-in]");
    await click('[data-mail-page$="postscript.htm"]');
    assert.match(await body(), /Local News/i);
    await capture("answer");
    console.log("TOMORROW_OK", sample);
    app.exit(0);
  } catch (e) {
    console.error(e.message.slice(0, 400), e.stack.slice(-300));
    app.exit(1);
  }
});
